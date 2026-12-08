import { useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { filterTasks, getUniqueTopics } from "../lib/tasks";

export function useFilteredTasks(tasks) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filterSubject = searchParams.get("subject") || "";
  const filterTopic = searchParams.get("topic") || "";
  const filterLevel = searchParams.get("level") || "";
  const searchQuery = searchParams.get("q") || "";

  const updateParam = useCallback(
    (key, value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setFilterSubject = useCallback((val) => updateParam("subject", val), [updateParam]);
  const setFilterTopic = useCallback((val) => updateParam("topic", val), [updateParam]);
  const setFilterLevel = useCallback((val) => updateParam("level", val), [updateParam]);
  const setSearchQuery = useCallback((val) => updateParam("q", val), [updateParam]);

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const uniqueTopics = useMemo(() => getUniqueTopics(tasks), [tasks]);

  const filteredTasks = useMemo(() => {
    return filterTasks(tasks, {
      subject: filterSubject,
      topic: filterTopic,
      level: filterLevel,
      query: searchQuery,
    });
  }, [tasks, filterSubject, filterTopic, filterLevel, searchQuery]);

  return {
    filterSubject,
    filterTopic,
    filterLevel,
    searchQuery,
    setFilterSubject,
    setFilterTopic,
    setFilterLevel,
    setSearchQuery,
    resetFilters,
    uniqueTopics,
    filteredTasks,
  };
}