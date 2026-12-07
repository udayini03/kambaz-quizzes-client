"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import { useModulesStore } from "../../../store/modulesStore";
import { useAccountContext } from "../../../account/AccountContext";
import * as client from "../../client";

export default function Modules() {
  const { cid } = useParams();
  const courseId = String(cid);
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";

  useEffect(() => {
    const load = async () => {
      setModules(await client.findModulesForCourse(courseId));
    };
    load().catch(() => setModules([]));
  }, [courseId, setModules]);

  return (
    <div>
      {canEdit && <ModulesControls />}
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module) => (
          <Module key={module._id} module={module} canEdit={canEdit} />
        ))}
      </ul>
    </div>
  );
}
