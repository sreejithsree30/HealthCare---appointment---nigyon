
import React, { useState } from 'react';
import DoctorsList from './components/DoctorList';
import DoctorProfile from './components/DoctorProfile';
import BookingForm from './components/BookingForm';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctorsData = [
    {
      id: 1,
      name: "Dr. Michael Johnson",
      specialty: "Cardiologist",
      rating: 4.9,
      reviewCount: 127,
      location: "Downtown Medical Center",
      experience: "15 years experience",
      consultationFee: 10560,
      image: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400",
      availability: "Available Today",
      availabilityStatus: "available",
      about: "Dr. Michael Johnson is a highly experienced cardiologist with over 15 years of practice. He specializes in preventive cardiology, heart disease management, and cardiovascular interventions. Dr. Johnson completed his medical degree from Harvard Medical School and his cardiology fellowship at Johns Hopkins Hospital.",
      specializations: [
        "Preventive Cardiology",
        "Heart Disease", 
        "Cardiac Catheterization",
        "Echocardiography"
      ],
      education: [
        "MD from Harvard Medical School",
        "Board Certified in Cardiology",
        "Fellowship in Interventional Cardiology"
      ],
      availableDates: [
        { label: "Today", date: "Dec 15" },
        { label: "Tomorrow", date: "Dec 16" },
        { label: "Mon", date: "Dec 18" }
      ],
      availableTimes: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"]
    },
    {
      id: 2,
      name: "Dr. Sarah Williams",
      specialty: "Dermatologist",
      rating: 4.8,
      reviewCount: 112,
      location: "Skin Care Clinic",
      experience: "12 years experience",
      consultationFee: 7832,
      image: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400",
      availability: "Next Available: Tomorrow",
      availabilityStatus: "busy",
      about: "Dr. Sarah Williams is a board-certified dermatologist specializing in medical and cosmetic dermatology. She has extensive experience in treating various skin conditions and performing advanced dermatological procedures.",
      specializations: [
        "Medical Dermatology",
        "Cosmetic Dermatology",
        "Skin Cancer Screening",
        "Laser Treatments"
      ],
      education: [
        "MD from Stanford Medical School",
        "Board Certified in Dermatology",
        "Fellowship in Mohs Surgery"
      ],
      availableDates: [
        { label: "Tomorrow", date: "Dec 16" },
        { label: "Mon", date: "Dec 18" },
        { label: "Tue", date: "Dec 19" }
      ],
      availableTimes: ["10:00 AM", "11:30 AM", "1:00 PM", "4:00 PM"]
    },
    {
      id: 3,
      name: "Dr. Emily Chen",
      specialty: "Pediatrician",
      rating: 4.9,
      reviewCount: 156,
      location: "Children's Health Center",
      experience: "10 years experience",
      consultationFee: 7920,
      image: "https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=400",
      availability: "Available Today",
      availabilityStatus: "available",
      about: "Dr. Emily Chen is a dedicated pediatrician with a passion for children's health and development. She provides comprehensive care for infants, children, and adolescents.",
      specializations: [
        "General Pediatrics",
        "Child Development",
        "Immunizations",
        "Adolescent Medicine"
      ],
      education: [
        "MD from UCLA Medical School",
        "Board Certified in Pediatrics",
        "Fellowship in Adolescent Medicine"
      ],
      availableDates: [
        { label: "Today", date: "Dec 15" },
        { label: "Tomorrow", date: "Dec 16" },
        { label: "Wed", date: "Dec 20" }
      ],
      availableTimes: ["9:30 AM", "11:00 AM", "2:30 PM", "4:30 PM"]
    },
    {
      id: 4,
      name: "Dr. Robert Martinez",
      specialty: "Orthopedic Surgeon",
      rating: 4.7,
      reviewCount: 203,
      location: "Sports Medicine Center",
      experience: "18 years experience",
      consultationFee: 13200,
      image: "https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=400",
      availability: "Available Today",
      availabilityStatus: "available",
      about: "Dr. Robert Martinez is an experienced orthopedic surgeon specializing in sports medicine and joint replacement surgery.",
      specializations: [
        "Sports Medicine",
        "Joint Replacement",
        "Arthroscopic Surgery",
        "Trauma Surgery"
      ],
      education: [
        "MD from Johns Hopkins",
        "Board Certified in Orthopedic Surgery",
        "Fellowship in Sports Medicine"
      ],
      availableDates: [
        { label: "Today", date: "Dec 15" },
        { label: "Thu", date: "Dec 21" },
        { label: "Fri", date: "Dec 22" }
      ],
      availableTimes: ["8:00 AM", "10:00 AM", "1:30 PM", "3:00 PM"]
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Neurologist",
      rating: 4.8,
      reviewCount: 94,
      location: "Brain & Spine Institute",
      experience: "14 years experience",
      consultationFee: 11440,
      image: "https://images.pexels.com/photos/5452299/pexels-photo-5452299.jpeg?auto=compress&cs=tinysrgb&w=400",
      availability: "Next Available: Tomorrow",
      availabilityStatus: "busy",
      about: "Dr. Lisa Thompson is a neurologist specializing in the diagnosis and treatment of neurological disorders.",
      specializations: [
        "Epilepsy",
        "Stroke Care",
        "Multiple Sclerosis",
        "Headache Disorders"
      ],
      education: [
        "MD from Mayo Clinic",
        "Board Certified in Neurology",
        "Fellowship in Epilepsy"
      ],
      availableDates: [
        { label: "Tomorrow", date: "Dec 16" },
        { label: "Wed", date: "Dec 20" },
        { label: "Thu", date: "Dec 21" }
      ],
      availableTimes: ["9:00 AM", "11:30 AM", "2:00 PM", "4:00 PM"]
    },
    {
      id: 6,
      name: "Dr. James Wilson",
      specialty: "Psychiatrist",
      rating: 4.6,
      reviewCount: 78,
      location: "Mental Health Clinic",
      experience: "16 years experience",
      consultationFee: 9680,
      image: "https://images.pexels.com/photos/5452297/pexels-photo-5452297.jpeg?auto=compress&cs=tinysrgb&w=400",
      availability: "Available Today",
      availabilityStatus: "available",
      about: "Dr. James Wilson is a psychiatrist with expertise in treating various mental health conditions.",
      specializations: [
        "Depression",
        "Anxiety Disorders",
        "ADHD",
        "Bipolar Disorder"
      ],
      education: [
        "MD from Columbia University",
        "Board Certified in Psychiatry",
        "Fellowship in Child Psychiatry"
      ],
      availableDates: [
        { label: "Today", date: "Dec 15" },
        { label: "Tomorrow", date: "Dec 16" },
        { label: "Mon", date: "Dec 18" }
      ],
      availableTimes: ["10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"]
    }
  ];

  const handleViewProfile = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('profile');
  };

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('booking');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedDoctor(null);
  };

  const handleBookingSuccess = () => {
    setCurrentView('list');
    setSelectedDoctor(null);
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        {currentView === 'list' && (
          <DoctorsList 
            doctors={doctorsData}
            onViewProfile={handleViewProfile}
            onBookAppointment={handleBookAppointment}
          />
        )}
        
        {currentView === 'profile' && selectedDoctor && (
          <DoctorProfile 
            doctor={selectedDoctor}
            onBack={handleBackToList}
            onBookAppointment={handleBookAppointment}
          />
        )}
        
        {currentView === 'booking' && selectedDoctor && (
          <BookingForm 
            doctor={selectedDoctor}
            onBack={handleBackToList}
            onSuccess={handleBookingSuccess}
          />
        )}
      </main>
      
      <Footer />
      {/* <BookedDetails /> */}
    </div>
  );
}

export default App;