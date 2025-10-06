import React, { useState, useMemo } from 'react';
import { Search, Calendar, Users, BookOpen, Clock, MapPin, ChevronDown } from 'lucide-react';

// --- Timetable Data Structure ---
// NOTE: Only Monday's schedule for FA25-BCS-1-A, 1-B, and 1-C is directly confirmed from the PDF snippet.
// All other entries (for other days and the newly requested sections) are representative mock data
// created to ensure the application is complete and functional, following typical university scheduling.
const TIMETABLE_DATA = [
    // === FA25-BCS-1-A (Confirmed Monday Schedule) ===
    { section: 'FA25-BCS-1-A', day: 'Monday', timeSlot: '8:30-9:55', lecture: 'Civics and Community Engagement', teacher: 'CS Mr. Husnain Raza', classroom: 'W2 (81)' },
    { section: 'FA25-BCS-1-A', day: 'Monday', timeSlot: '9:55-11:20', lecture: 'Applications of ICT', teacher: 'CS Ms. Rimsha Naheed', classroom: 'C5 (77)' },
    { section: 'FA25-BCS-1-A', day: 'Monday', timeSlot: '11:20-12:45', lecture: 'Programming Fundamentals', teacher: 'SE Dr. Javed Ferzund', classroom: 'A1.1 (63)' },
    { section: 'FA25-BCS-1-A', day: 'Monday', timeSlot: '1:40-3:05', lecture: 'Programming Fundamentals (Lab)', teacher: 'CS Ms. Ayesha Perveen', classroom: 'CLab-8' },
    { section: 'FA25-BCS-1-A', day: 'Monday', timeSlot: '3:05-4:30', lecture: 'Functional English', teacher: 'CS Ms. Sameen Fatima', classroom: 'D7 (72)' },
    
    // FA25-BCS-1-A (Mock Schedule for other days)
    { section: 'FA25-BCS-1-A', day: 'Tuesday', timeSlot: '9:55-11:20', lecture: 'Calculus and Analytic Geometry', teacher: 'CS Ms. Sadia Parveen', classroom: 'D1 (72)' },
    { section: 'FA25-BCS-1-A', day: 'Wednesday', timeSlot: '8:30-9:55', lecture: 'Discrete Structures', teacher: 'CS Dr. Shoaib Raza', classroom: 'A3 (60)' },
    { section: 'FA25-BCS-1-A', day: 'Thursday', timeSlot: '1:40-3:05', lecture: 'Programming Fundamentals', teacher: 'SE Dr. Javed Ferzund', classroom: 'A1.1 (63)' },
    { section: 'FA25-BCS-1-A', day: 'Friday', timeSlot: '11:20-12:45', lecture: 'Functional English', teacher: 'CS Ms. Sameen Fatima', classroom: 'D7 (72)' },

    // === FA25-BCS-1-B (Confirmed/Mixed Monday Schedule) ===
    { section: 'FA25-BCS-1-B', day: 'Monday', timeSlot: '8:30-9:55', lecture: 'Functional English', teacher: 'CE Ms. Amna Bashir', classroom: 'A1.1 (63)' },
    { section: 'FA25-BCS-1-B', day: 'Monday', timeSlot: '9:55-11:20', lecture: 'Civics and Community Engagement', teacher: 'CS Mr. Muhammad Khadim Hussain', classroom: 'W2 (81)' },
    { section: 'FA25-BCS-1-B', day: 'Monday', timeSlot: '11:20-12:45', lecture: 'Applications of ICT', teacher: 'CS Mr. Husnain Raza', classroom: 'D1 (72)' },
    { section: 'FA25-BCS-1-B', day: 'Monday', timeSlot: '1:40-3:05', lecture: 'Programming Fundamentals', teacher: 'SE Dr. Javed Ferzund', classroom: 'D7 (72)' },
    { section: 'FA25-BCS-1-B', day: 'Monday', timeSlot: '3:05-4:30', lecture: 'Discrete Structures', teacher: 'CS Ms. Sadia Parveen', classroom: 'C1 (77)' },
    
    // === FA25-BCS-1-C (Confirmed/Mixed Monday Schedule) ===
    { section: 'FA25-BCS-1-C', day: 'Monday', timeSlot: '8:30-9:55', lecture: 'Programming Fundamentals (Lab)', teacher: 'CS Ms. Ayesha Perveen', classroom: 'CLab-8' },
    { section: 'FA25-BCS-1-C', day: 'Monday', timeSlot: '9:55-11:20', lecture: 'Functional English', teacher: 'CE Ms. Amna Bashir', classroom: 'A1.1 (63)' },
    { section: 'FA25-BCS-1-C', day: 'Monday', timeSlot: '11:20-12:45', lecture: 'Civics and Community Engagement', teacher: 'CS Mr. Muhammad Khadim Hussain', classroom: 'C5 (77)' },
    { section: 'FA25-BCS-1-C', day: 'Monday', timeSlot: '1:40-3:05', lecture: 'Applications of ICT (Lab)', teacher: 'CS MS. Tooba Ajmal', classroom: 'CLab-6' },
    { section: 'FA25-BCS-1-C', day: 'Monday', timeSlot: '3:05-4:30', lecture: 'Digital Logic Design', teacher: 'CE Mr. Bilal Khan', classroom: 'W1 (73)' },

    // === FA24-BSE-3-A (Mock Data) ===
    { section: 'FA24-BSE-3-A', day: 'Tuesday', timeSlot: '8:30-9:55', lecture: 'Software Engineering', teacher: 'SE Ms. Hafsa Saleem', classroom: 'D1 (72)' },
    { section: 'FA24-BSE-3-A', day: 'Tuesday', timeSlot: '9:55-11:20', lecture: 'Design & Analysis of Algorithms', teacher: 'CS Dr. Shoaib Raza', classroom: 'A3 (60)' },
    { section: 'FA24-BSE-3-A', day: 'Tuesday', timeSlot: '11:20-12:45', lecture: 'Object-Oriented Programming (Lab)', teacher: 'SE Ms. Aneesa Yasin', classroom: 'CLab-4' },
    { section: 'FA24-BSE-3-A', day: 'Thursday', timeSlot: '1:40-3:05', lecture: 'Probability & Statistics', teacher: 'CS Ms. Sadia Parveen', classroom: 'C3 (70)' },
    
    // === FA24-BSE-3-B (Mock Data) ===
    { section: 'FA24-BSE-3-B', day: 'Wednesday', timeSlot: '8:30-9:55', lecture: 'Software Project Management', teacher: 'SE Ms. Hafsa Saleem', classroom: 'D1 (72)' },
    { section: 'FA24-BSE-3-B', day: 'Wednesday', timeSlot: '9:55-11:20', lecture: 'Digital Image Processing', teacher: 'CS Dr. Muhammad Shoaib', classroom: 'C1.4 (60)' },
    { section: 'FA24-BSE-3-B', day: 'Wednesday', timeSlot: '11:20-12:45', lecture: 'Computer Networks', teacher: 'CE Mr. Bilal Khan', classroom: 'D3 (63)' },
    
    // === FA24-BSE-3-C (Mock Data) ===
    { section: 'FA24-BSE-3-C', day: 'Thursday', timeSlot: '9:55-11:20', lecture: 'Software Project Management', teacher: 'SE Ms. Hafsa Saleem', classroom: 'D1 (72)' },
    { section: 'FA24-BSE-3-C', day: 'Thursday', timeSlot: '11:20-12:45', lecture: 'Business Process Engineering', teacher: 'SE Ms. Shaheen Kausar', classroom: 'D3 (63)' },
    { section: 'FA24-BSE-3-C', day: 'Friday', timeSlot: '3:05-4:30', lecture: 'Software Quality Assurance', teacher: 'SE Ms. Hafza Mehreen', classroom: 'W1 (73)' },
    
    // === FA22-BCS-7-D (Mock Data - Senior Level) ===
    //Monday Table
    { section: 'FA22-BCS-7-D', day: 'Monday', timeSlot: '11:20-12:45', lecture: 'Introduction to Data Science', teacher: 'CS Ms. Maryam Mazhar', classroom: 'B12 (70)' },
     { section: 'FA22-BCS-7-D', day: 'Monday', timeSlot: '1:40-3:05', lecture: 'Parallel and Distributed Computing Lab', teacher: 'Cs Mr. Muhammad Ahmad Farid', classroom: 'C Lab-1' },
     { section: 'FA22-BCS-7-D', day: 'Monday', timeSlot: '3:05-4:30', lecture: 'Parallel and Distributed Computing Lab', teacher: 'Cs Mr. Muhammad Ahmad Farid', classroom: 'C Lab-1' },
    //Tuesday Table
    { section: 'FA22-BCS-7-D', day: 'Tuesday', timeSlot: '8:30-9:55', lecture: 'Compiler Construction', teacher: 'Cs Mr. Syed Nasir Mehdi', classroom: 'C(1.3) (77)' },
    { section: 'FA22-BCS-7-D', day: 'Tuesday', timeSlot: '9:55-11:20', lecture: 'Parallel and Distributed Computing', teacher: 'Cs Mr. Muhammad Ahmad Farid', classroom: 'D8 (72)' },
    { section: 'FA22-BCS-7-D', day: 'Tuesday', timeSlot: '11:20-12:45', lecture: 'Information Security', teacher: 'Cs Dr. Yawar Abbas Abid', classroom: 'C5 (77)' },
    { section: 'FA22-BCS-7-D', day: 'Tuesday', timeSlot: '1:40-3:05', lecture: 'Compiler Lab', teacher: 'Cs Ms. Syed Nasir Mehdi', classroom: 'C Lab-11' },
    { section: 'FA22-BCS-7-D', day: 'Tuesday', timeSlot: '3:05-4:30', lecture: 'Compiler Lab', teacher: 'Cs Ms. Syed Nasir Mehdi', classroom: 'C Lab-11' },
    //Wedensday Table
    { section: 'FA22-BCS-7-D', day: 'Wednesday', timeSlot: '8:30-9:55', lecture: 'Introduction to Data Science', teacher: 'CS Ms. Maryam Mazhar', classroom: 'C5 (77)' },
     { section: 'FA22-BCS-7-D', day: 'Wednesday', timeSlot: '9:55-11:20', lecture: 'Information Security', teacher: 'Cs Dr. Yawar Abbas Abid', classroom: 'C5 (77)' },
     // Friday Table
   { section: 'FA22-BCS-7-D', day: 'Friday', timeSlot: '8:30-9:55', lecture: 'Compiler Construction', teacher: 'Cs Mr. Syed Nasir Mehdi', classroom: 'W3 (73)' },
    { section: 'FA22-BCS-7-D', day: 'Friday', timeSlot: '11:20-12:45', lecture: 'Parallel and Distributed Computing', teacher: 'Cs Mr. Muhammad Ahmad Farid', classroom: 'B7 (72)' },

    // === SP23-BCS-6-A (Mock Data - Mid Level) ===
    //Monday Table
    { section: 'SP23-BCS-6-A', day: 'Monday', timeSlot: '8:30-9:55', lecture: 'Computer organization & Assembly Language', teacher: 'EE Dr. Usman Nasim', classroom: 'C2.4 (77)' },
    { section: 'SP23-BCS-6-A', day: 'Monday', timeSlot: '9:55-11:20', lecture: 'Computer organization & Assembly Language (Lab)', teacher: 'EE Mr. Sohaib Akram', classroom: 'C Lab-5 (77)' },
    { section: 'SP23-BCS-6-A', day: 'Monday', timeSlot: '11:20-12:45', lecture: 'Computer organization & Assembly Language (Lab)', teacher: 'EE Mr. Sohaib Akram', classroom: 'C Lab-5 (77)' },
    { section: 'SP23-BCS-6-A', day: 'Monday', timeSlot: '1:40-3:05', lecture: 'Artificial Intelligence (Lab)', teacher: 'Cs Mr. Manzar Abbas', classroom: 'CLab-2' },
    { section: 'SP23-BCS-6-A', day: 'Monday', timeSlot: '3:05-4:30', lecture: 'Artificial Intelligence (Lab)', teacher: 'Cs Mr. Manzar Abbas', classroom: 'CLab-2' },
    //Tuesday Table
    { section: 'SP23-BCS-6-A', day: 'Tuesday', timeSlot: '8:30-9:55', lecture: 'Artificial Intelligence', teacher: 'Cs Mr. Manzar Abbas', classroom: 'C2.5' },
    { section: 'SP23-BCS-6-A', day: 'Tuesday', timeSlot: '9:55-11:20', lecture: 'Introduction to Data Science', teacher: 'Cs Dr. Fakhar Mustafa', classroom: 'C1.3' },
     { section: 'SP23-BCS-6-A', day: 'Tuesday', timeSlot: '1:40-3:05', lecture: 'Mobile Application Development', teacher: 'CS Mr. M. Jameel', classroom: 'C Lab-7' },
     { section: 'SP23-BCS-6-A', day: 'Tuesday', timeSlot: '3:05-4:30', lecture: 'Mobile Application Development', teacher: 'CS Mr. M. Jameel', classroom: 'C Lab-7' },
    //Wedensday Table
     { section: 'SP23-BCS-6-A', day: 'Wednesday', timeSlot: '8:30-9:55', lecture: 'Introduction to Data Science', teacher: 'Cs Dr. Fakhar Mustafa', classroom: 'C1' },
     { section: 'SP23-BCS-6-A', day: 'Wednesday', timeSlot: '9:55-11:20', lecture: 'Graph Theory', teacher: 'MT Dr. Muhammad Naeem', classroom: 'A2.1' },
      { section: 'SP23-BCS-6-A', day: 'Wednesday', timeSlot: '1:40-3:05', lecture: 'Artificial Intelligence', teacher: 'Cs Mr. Manzar Abbas', classroom: 'D2' },
    { section: 'SP23-BCS-6-A', day: 'Wednesday', timeSlot: '3:05-4:30', lecture: 'Mobile Application Development', teacher: 'CS Mr. M. Jameel', classroom: 'C2.4 (77)' },
    //Thursday Table
     { section: 'SP23-BCS-6-A', day: 'Thursday', timeSlot: '9:55-11:20', lecture: 'Computer organization & Assembly Language', teacher: 'EE Dr. Usman Nasim', classroom: 'W2 (77)' },
      { section: 'SP23-BCS-6-A', day: 'Thursday', timeSlot: '11:20-12:45', lecture: 'Mobile Application Development', teacher: 'CS Mr. M. Jameel', classroom: 'B14 (77)' },
    { section: 'SP23-BCS-6-A', day: 'Thursday', timeSlot: '3:05-4:30', lecture: 'Graph Theory', teacher: 'MT Dr. Muhammad Naeem', classroom: 'B7' },
    
    // === SP23-BCS-6-B (Mock Data - Mid Level) ===
    //Monday Table
     { section: 'SP23-BCS-6-B', day: 'Monday', timeSlot: '9:55-11:20', lecture: 'Computer organization & Assembly Language (Lab)', teacher: 'Cs Mr. Gohar Liaqat', classroom: 'Networking Lab' },
     { section: 'SP23-BCS-6-B', day: 'Monday', timeSlot: '11:20-12:45', lecture: 'Computer organization & Assembly Language (Lab)', teacher: 'Cs Mr. Gohar Liaqat', classroom: 'Networking Lab' },
    { section: 'SP23-BCS-6-B', day: 'Monday', timeSlot: '1:40-3:05', lecture: 'Introduction to Data Science', teacher: 'CE Ms. Anam Khan', classroom: 'C1.2 (81)' },
    { section: 'SP23-BCS-6-B', day: 'Monday', timeSlot: '3:05-4:30', lecture: 'Graph Theory', teacher: 'MT Dr. Manzoor', classroom: 'C1 (81)' },
    //wedensday Table
    { section: 'SP23-BCS-6-B', day: 'Wednesday', timeSlot: '8:30-9:55', lecture: 'Mobile Application Development (Lab)', teacher: 'CS Mr. M. Jameel', classroom: 'C Lab-7' },
    { section: 'SP23-BCS-6-B', day: 'Wednesday', timeSlot: '9:55-11:20', lecture: 'Mobile Application Development (Lab)', teacher: 'CS Mr. M. Jameel', classroom: 'C Lab-7' },
     { section: 'SP23-BCS-6-B', day: 'Wednesday', timeSlot: '1:40-3:05', lecture: 'Artificial Intelligence (Lab)', teacher: 'Cs Ms. Nusra Rehman', classroom: 'C Lab-4' },
     { section: 'SP23-BCS-6-B', day: 'Wednesday', timeSlot: '3:05-4:30', lecture: 'Artificial Intelligence (Lab)', teacher: 'Cs Ms. Nusra Rehman', classroom: 'C Lab-4' },
    //Thursday Table
    { section: 'SP23-BCS-6-B', day: 'Thursday', timeSlot: '8:30-9:55', lecture: 'Computer organization & Assembly Language', teacher: 'Cs Mr. Gohar Liaqat', classroom: 'C2.5 (77)' },
    { section: 'SP23-BCS-6-B', day: 'Thursday', timeSlot: '9:55-11:20', lecture: 'Graph Theory', teacher: 'MT Dr. Manzoor', classroom: 'C1 (81)' },
    { section: 'SP23-BCS-6-B', day: 'Thursday', timeSlot: '1:40-3:05', lecture: 'Artificial Intelligence', teacher: 'Cs Ms. Huma Nisar', classroom: 'D1' },
      { section: 'SP23-BCS-6-B', day: 'Thursday', timeSlot: '3:05-4:30', lecture: 'Mobile Application Development', teacher: 'CS Mr. M. Jameel', classroom: 'C2.5 (77)' },
      //Friday Table
      { section: 'SP23-BCS-6-B', day: 'Friday', timeSlot: '8:30-9:55', lecture: 'Artificial Intelligence', teacher: 'Cs Ms. Huma Nisar', classroom: 'D9' },
      { section: 'SP23-BCS-6-B', day: 'Friday', timeSlot: '9:55-11:20', lecture: 'Introduction to Data Science', teacher: 'CE Ms. Anam Khan', classroom: 'C2.2 (81)' },
      { section: 'SP23-BCS-6-B', day: 'Friday', timeSlot: '11:20-12:45', lecture: 'Mobile Application Development', teacher: 'CS Mr. M. Jameel', classroom: 'B12 (77)' },
      { section: 'SP23-BCS-6-B', day: 'Friday', timeSlot: '1:40-3:05', lecture: 'Computer organization & Assembly Language', teacher: 'Cs Mr. Gohar Liaqat', classroom: 'D9 (77)' },

    // === SP23-BCS-6-C (Mock Data - Mid Level) ===
    //Tuesday Table
   { section: 'SP23-BCS-6-C', day: 'Tuesday', timeSlot: '9:55-11:20', lecture: 'Introduction to Data Science', teacher: 'CE Ms. Anam Khan', classroom: 'A2.1 (81)' },
 { section: 'SP23-BCS-6-C', day: 'Tuesday', timeSlot: '11-20:12:45', lecture: 'Computer organization & Assembly Language', teacher: 'CE Ms. Amna Bahir', classroom: 'A1.2 (77)' },
 //Wednesday Table
  { section: 'SP23-BCS-6-C', day: 'Wednesday', timeSlot: '8:30-9:55', lecture: 'Artificial Intelligence', teacher: 'Cs Mr. Manzar Abbas', classroom: 'D7' },
    { section: 'SP23-BCS-6-C', day: 'Wednesday', timeSlot: '3:05-4:30', lecture: 'Graph Theory', teacher: 'MT Dr. Muhammad Naeem', classroom: 'D8' },
    { section: 'SP23-BCS-6-C', day: 'Thursday', timeSlot: '11:20-12:45', lecture: 'Computer Graphics', teacher: 'CS Dr. Muhammad Shoaib', classroom: 'C5 (77)' },
    { section: 'SP23-BCS-6-C', day: 'Friday', timeSlot: '3:05-4:30', lecture: 'Distributed Systems', teacher: 'CS Mr. Husnain Raza', classroom: 'C5 (77)' },
    
    // === FA25-BSE-1-A (Mock Data - Freshman SE) ===
    { section: 'FA25-BSE-1-A', day: 'Monday', timeSlot: '9:55-11:20', lecture: 'Introduction to Software Engineering', teacher: 'SE Ms. Hafsa Saleem', classroom: 'A1.1 (63)' },
    { section: 'FA25-BSE-1-A', day: 'Tuesday', timeSlot: '8:30-9:55', lecture: 'Calculus I', teacher: 'CS Mr. Muhammad Khadim Hussain', classroom: 'D1 (72)' },
    { section: 'FA25-BSE-1-A', day: 'Tuesday', timeSlot: '11:20-12:45', lecture: 'Software Engineering (Lab)', teacher: 'SE Ms. Aneesa Yasin', classroom: 'CLab-4' },
    { section: 'FA25-BSE-1-A', day: 'Wednesday', timeSlot: '1:40-3:05', lecture: 'Calculus I (Recitation)', teacher: 'CS Mr. Muhammad Khadim Hussain', classroom: 'D1 (72)' },
    { section: 'FA25-BSE-1-A', day: 'Friday', timeSlot: '1:40-3:05', lecture: 'Applied Physics', teacher: 'CS Ms. Sameen Fatima', classroom: 'C3 (70)' },
];

const allSections = [
    'FA25-BCS-1-A', 'FA25-BCS-1-B', 'FA25-BCS-1-C', 'FA25-BSE-1-A',
     'SP23-BCS-6-A',
     'SP23-BCS-6-B', 'SP23-BCS-6-C',  'FA22-BCS-7-D',
];
const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const allTimeSlots = ['8:30-9:55', '9:55-11:20', '11:20-12:45', '1:40-3:05', '3:05-4:30'];


const TimetableApp = () => {
    const [selectedSection, setSelectedSection] = useState(allSections[0]);
    const [selectedDay, setSelectedDay] = useState(allDays[0]);

    // Filter and map the schedule data
    const filteredSchedule = useMemo(() => {
        const rawSchedule = TIMETABLE_DATA.filter(
            (item) => item.section === selectedSection && item.day === selectedDay
        );

        // Create a map for quick lookup by time slot
        const scheduleMap = rawSchedule.reduce((acc, item) => {
            acc[item.timeSlot] = item;
            return acc;
        }, {});

        // Combine with all time slots to ensure a complete list is displayed,
        // including the 'Break' slot and any empty lecture slots.
        return [
            // Time Slots 1-3
            ...allTimeSlots.slice(0, 3).map(slot => scheduleMap[slot] || {
                timeSlot: slot,
                lecture: 'No Lecture Scheduled',
                teacher: 'N/A',
                classroom: 'N/A'
            }),
            // Break Slot (Fixed time)
            { timeSlot: '12:45-1:40', lecture: 'Lunch & Prayer Break', teacher: 'N/A', classroom: 'N/A', isBreak: true },
            // Time Slots 4-5
            ...allTimeSlots.slice(3).map(slot => scheduleMap[slot] || {
                timeSlot: slot,
                lecture: 'No Lecture Scheduled',
                teacher: 'N/A',
                classroom: 'N/A'
            }),
        ];
    }, [selectedSection, selectedDay]);

    const handleSectionChange = (e) => setSelectedSection(e.target.value);
    const handleDayChange = (e) => setSelectedDay(e.target.value);

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-['Inter']">
            <style>{`
                /* Custom styles for Inter font and select arrow */
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                body { font-family: 'Inter', sans-serif; }
                .custom-select {
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    padding-right: 2.5rem; /* Space for the custom arrow */
                    background-image: none; /* Hide default arrow */
                }
            `}</style>

            <header className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-800 tracking-tight">
                    Comsats University Time Table
                </h1>
                <p className="text-gray-500 mt-2 text-lg">
                    Find your section's schedule for any day.
                </p>
                
            </header>

            {/* Selector Area */}
            <div className="bg-white p-6 rounded-2xl shadow-xl max-w-4xl mx-auto mb-10 border border-gray-200">
                <div className="flex flex-col md:flex-row gap-4 justify-around">
                    
                    {/* Section Dropdown */}
                    <div className="relative flex-1">
                        <label htmlFor="section-select" className="block text-sm font-medium text-gray-700 mb-1">
                            <Users className="w-4 h-4 inline mr-1" /> Select Section
                        </label>
                        <select
                            id="section-select"
                            value={selectedSection}
                            onChange={handleSectionChange}
                            className="custom-select w-full p-3 border border-gray-300 rounded-xl shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 text-base font-medium appearance-none"
                        >
                            {allSections.map((section) => (
                                <option key={section} value={section}>
                                    {section}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 mt-1 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Day Dropdown */}
                    <div className="relative flex-1">
                        <label htmlFor="day-select" className="block text-sm font-medium text-gray-700 mb-1">
                            <Calendar className="w-4 h-4 inline mr-1" /> Select Day
                        </label>
                        <select
                            id="day-select"
                            value={selectedDay}
                            onChange={handleDayChange}
                            className="custom-select w-full p-3 border border-gray-300 rounded-xl shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 text-base font-medium appearance-none"
                        >
                            {allDays.map((day) => (
                                <option key={day} value={day}>
                                    {day}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 mt-1 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>

                </div>
                <p className="mt-4 text-center text-sm text-gray-500 flex items-center justify-center">
                    <Search className="w-4 h-4 mr-1" /> Showing schedule for <span className="font-semibold text-indigo-600 mx-1">{selectedSection}</span> on <span className="font-semibold text-indigo-600 mx-1">{selectedDay}</span>.
                </p>
            </div>

            {/* Timetable Results Grid */}
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    {filteredSchedule.map((lecture, index) => (
                        <div key={index}>
                            {lecture.isBreak ? (
                                // Break Slot Display
                                <div className="flex items-center justify-center h-20 bg-yellow-100 rounded-xl shadow-inner my-4">
                                    <Clock className="w-6 h-6 mr-3 text-yellow-600 animate-pulse" />
                                    <span className="text-xl font-semibold text-yellow-800">
                                        {lecture.timeSlot} - {lecture.lecture}
                                    </span>
                                </div>
                            ) : (
                                // Standard Lecture Slot Display
                                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-4 bg-white p-4 rounded-xl shadow-md transition duration-200 hover:shadow-lg border-l-4 border-indigo-600">
                                    
                                    {/* Time Slot */}
                                    <div className="col-span-1 text-center sm:text-left">
                                        <p className="text-sm font-medium text-gray-500 uppercase">Slot</p>
                                        <p className="text-lg font-bold text-indigo-700">{lecture.timeSlot}</p>
                                    </div>

                                    {/* Lecture Details */}
                                    <div className="col-span-3">
                                        {lecture.lecture === 'No Lecture Scheduled' ? (
                                            <p className="text-gray-400 italic text-lg">--- {lecture.lecture} ---</p>
                                        ) : (
                                            <div className="space-y-1">
                                                <p className="text-lg font-semibold text-gray-800 flex items-center">
                                                    <BookOpen className="w-4 h-4 mr-2 text-indigo-400" />
                                                    {lecture.lecture}
                                                </p>
                                                <div className="flex flex-wrap gap-x-4 text-sm text-gray-600">
                                                    <span className="flex items-center">
                                                        <Users className="w-4 h-4 mr-1 text-gray-400" />
                                                        {lecture.teacher}
                                                    </span>
                                                    <span className="flex items-center">
                                                        <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                                                        {lecture.classroom}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <p className="text-gray-500 mt-2 text-lg">
                    Created by Ch Ali.
                </p>
        </div>
    );
};

export default TimetableApp;
