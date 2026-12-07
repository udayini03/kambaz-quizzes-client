import Lesson from "./Lesson";
import ModuleControlButtons from "./ModuleControlButtons";
import { useModulesStore, type CourseModule } from "../../../store/modulesStore";
import * as client from "../../client";

export default function Module({
  module,
  canEdit = true,
}: {
  module: CourseModule;
  canEdit?: boolean;
}) {
  const updateModule = useModulesStore((state) => state.updateModule);
  const onUpdateModule = async (updated: CourseModule) => {
    await client.updateModule(updated);
    updateModule(updated);
  };
  return (
    <li
      id={`wd-module-${module._id}`}
      className="wd-module mb-5 overflow-hidden border border-neutral-300"
    >
      <div className="wd-title flex items-center justify-between gap-2 bg-neutral-200 p-3 font-semibold">
        {module.editing ? (
          <input
            className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base font-normal"
            defaultValue={module.name}
            autoFocus
            onChange={(e) => updateModule({ ...module, name: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onUpdateModule({ ...module, editing: false });
              }
            }}
          />
        ) : (
          <span>{module.name}</span>
        )}
        {canEdit && <ModuleControlButtons moduleId={module._id} />}
      </div>
      <ul className="wd-lessons m-0 list-none p-0">
        {module.lessons?.map((lesson) => (
          <Lesson key={lesson._id} title={lesson.name} />
        ))}
      </ul>
    </li>
  );
}
