import { useState, useEffect } from 'react';
import { differenceInTime } from 'date-fns'; // Actually I'll use native JS or pure data-fns if installed. Wait, I installed date-fns.
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';

const CountdownTimer = ({ deadline }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const end = new Date(deadline);

        const interval = setInterval(() => {
            const now = new Date();
            if (now >= end) {
                clearInterval(interval);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            setTimeLeft({
                days: differenceInDays(end, now),
                hours: differenceInHours(end, now) % 24,
                minutes: differenceInMinutes(end, now) % 60,
                seconds: differenceInSeconds(end, now) % 60,
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [deadline]);

    return (
        <div className="flex space-x-2 font-mono mt-4 border border-white/10 p-2 rounded-lg bg-[#1A1A1A]">
            <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-bold text-[#D90429]">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase text-gray-500">Days</span>
            </div>
            <div className="flex flex-col items-center justify-center">
                <span className="text-gray-500">:</span>
            </div>
            <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-bold text-[#F5F5F5]">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase text-gray-500">Hrs</span>
            </div>
            <div className="flex flex-col items-center justify-center">
                <span className="text-gray-500">:</span>
            </div>
            <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-bold text-[#F5F5F5]">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase text-gray-500">Min</span>
            </div>
            <div className="flex flex-col items-center justify-center">
                <span className="text-gray-500">:</span>
            </div>
            <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-bold text-[#F5F5F5]">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase text-gray-500">Sec</span>
            </div>
        </div>
    );
};

export default CountdownTimer;
