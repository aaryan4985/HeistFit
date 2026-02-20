import React, { createContext, useState, useEffect, useContext } from 'react';
import { initialMissions } from '../utils/data';

const MissionsContext = createContext();

export const useMissions = () => useContext(MissionsContext);

export const MissionsProvider = ({ children }) => {
    const [missions, setMissions] = useState(() => {
        const saved = localStorage.getItem('heistFitMissions');
        return saved ? JSON.parse(saved) : initialMissions;
    });

    useEffect(() => {
        localStorage.setItem('heistFitMissions', JSON.stringify(missions));
    }, [missions]);

    const addMission = (mission) => {
        setMissions((prev) => [...prev, { ...mission, id: `m_${Date.now()}` }]);
    };

    const updateMission = (id, updatedFields) => {
        setMissions((prev) =>
            prev.map((m) => (m.id === id ? { ...m, ...updatedFields } : m))
        );
    };

    const toggleTask = (missionId, phaseId, taskId) => {
        setMissions((prev) =>
            prev.map((mission) => {
                if (mission.id !== missionId) return mission;

                let allPhasesCompleted = true;

                const updatedPhases = mission.phases.map((phase) => {
                    if (phase.id !== phaseId) {
                        if (!phase.completed) allPhasesCompleted = false;
                        return phase;
                    }

                    let allTasksCompleted = true;
                    const updatedTasks = phase.tasks.map((task) => {
                        if (task.id !== taskId) {
                            if (!task.completed) allTasksCompleted = false;
                            return task;
                        }
                        const completed = !task.completed;
                        if (!completed) allTasksCompleted = false;
                        return { ...task, completed };
                    });

                    const phaseCompleted = allTasksCompleted;
                    if (!phaseCompleted) allPhasesCompleted = false;

                    return { ...phase, tasks: updatedTasks, completed: phaseCompleted };
                });

                return { ...mission, phases: updatedPhases };
            })
        );
    };

    const deleteMission = (id) => {
        setMissions((prev) => prev.filter((m) => m.id !== id));
    };

    const getOverallProgress = () => {
        if (missions.length === 0) return 0;

        let totalTasks = 0;
        let completedTasks = 0;

        missions.forEach((m) => {
            m.phases.forEach((p) => {
                p.tasks.forEach((t) => {
                    totalTasks++;
                    if (t.completed) completedTasks++;
                });
            });
        });

        return totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    };

    return (
        <MissionsContext.Provider value={{ missions, addMission, updateMission, toggleTask, deleteMission, getOverallProgress }}>
            {children}
        </MissionsContext.Provider>
    );
};
