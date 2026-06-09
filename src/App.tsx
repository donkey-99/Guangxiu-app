import { useState } from 'react';
import BottomNav from './components/BottomNav';
import HomePage from './pages/Home';
import MatchPage from './pages/Match';
import NotificationsPage from './pages/Notifications';
import ProfilePage from './pages/Profile';
import SystemNotifications from './pages/SystemNotifications';
import InteractiveMessages from './pages/InteractiveMessages';
import CommentsMessages from './pages/CommentsMessages';
import MyReservations from './pages/MyReservations';
import ReservationDetail from './pages/ReservationDetail';
import FeaturedExperiences from './pages/FeaturedExperiences';
import ExperienceDetail from './pages/ExperienceDetail';
import BookingConfirm from './pages/BookingConfirm';
import Chat from './pages/Chat';
import MasterReviewDetail from './pages/MasterReviewDetail';
import EventDetail from './pages/EventDetail';
import ArtworkDetail from './pages/ArtworkDetail';
import ArtworkComments from './pages/ArtworkComments';
import InterestTags from './pages/InterestTags';
import PrivacySettings from './pages/PrivacySettings';
import HelpSupport from './pages/HelpSupport';
import FollowList from './pages/FollowList';
import MyArtworksWaterfall from './pages/MyArtworksWaterfall';
import MyEventsWaterfall from './pages/MyEventsWaterfall';
import EditProfile from './pages/EditProfile';
import EmbroideryMapDetail from './pages/EmbroideryMapDetail';
import ShowcasePage from './pages/Showcase';
import AllScreens from './pages/AllScreens';

export default function App() {
  const queryParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialTab = queryParams?.get('view') === 'all-screens' ? 'all-screens' : 'home';
  const [currentTab, setCurrentTab] = useState(initialTab);

  const renderContent = () => {
    if (currentTab === 'reservation-detail' || currentTab.startsWith('reservation-detail-')) {
      const parts = currentTab.split('-');
      const isFromHome = currentTab.includes('-home-');
      let idStr = '1';
      let section: 'detail' | 'modify' | 'voucher' | 'chat' = 'detail';
      
      if (currentTab === 'reservation-detail') {
        idStr = '1';
      } else if (isFromHome) {
        idStr = parts[3] || '1';
        if (parts[4]) {
          section = parts[4] as any;
        }
      } else {
        idStr = parts[2] || '1';
        if (parts[3]) {
          section = parts[3] as any;
        }
      }
      
      const idNum = parseInt(idStr) || 1;
      const backTab = isFromHome ? 'home' : 'my-reservations';
      
      return (
        <ReservationDetail 
          id={idNum} 
          initialSection={section}
          onBack={() => setCurrentTab(backTab)} 
        />
      );
    }

    if (currentTab.startsWith('experience-detail-featured-')) {
      const expId = currentTab.replace('experience-detail-featured-', '');
      return (
        <ExperienceDetail 
          id={expId} 
          onBack={() => setCurrentTab('featured-experiences')} 
          onNavigate={(path) => {
            if (path === 'booking-confirm') {
              setCurrentTab(`booking-confirm-featured-${expId}`);
            } else if (path === 'chat') {
              setCurrentTab(`chat-featured-${expId}`);
            } else if (path === 'embroidery-map-detail') {
              setCurrentTab(`embroidery-map-detail-featured-${expId}`);
            } else {
              setCurrentTab(path);
            }
          }} 
        />
      );
    }

    if (currentTab.startsWith('experience-detail-')) {
      const expId = currentTab.replace('experience-detail-', '');
      return (
        <ExperienceDetail 
          id={expId} 
          onBack={() => setCurrentTab('home')} 
          onNavigate={(path) => {
            if (path === 'booking-confirm') {
              setCurrentTab(`booking-confirm-${expId}`);
            } else if (path === 'chat') {
              setCurrentTab(`chat-${expId}`);
            } else if (path === 'embroidery-map-detail') {
              setCurrentTab(`embroidery-map-detail-${expId}`);
            } else {
              setCurrentTab(path);
            }
          }} 
        />
      );
    }

    if (currentTab.startsWith('booking-confirm-featured-')) {
      const expId = currentTab.replace('booking-confirm-featured-', '');
      return <BookingConfirm onBack={() => setCurrentTab(`experience-detail-featured-${expId}`)} onNavigate={setCurrentTab} />;
    }

    if (currentTab.startsWith('booking-confirm-')) {
      const expId = currentTab.replace('booking-confirm-', '');
      return <BookingConfirm onBack={() => setCurrentTab(`experience-detail-${expId}`)} onNavigate={setCurrentTab} />;
    }

    if (currentTab.startsWith('chat-featured-')) {
      const expId = currentTab.replace('chat-featured-', '');
      return <Chat onBack={() => setCurrentTab(`experience-detail-featured-${expId}`)} />;
    }

    if (currentTab.startsWith('chat-master')) {
      return <Chat onBack={() => setCurrentTab('notifications')} partner="master" />;
    }

    if (currentTab.startsWith('chat-') && currentTab !== 'chat') {
      const expId = currentTab.replace('chat-', '');
      return <Chat onBack={() => setCurrentTab(`experience-detail-${expId}`)} />;
    }

    if (currentTab.startsWith('embroidery-map-detail-featured-')) {
      const expId = currentTab.replace('embroidery-map-detail-featured-', '');
      return <EmbroideryMapDetail onBack={() => setCurrentTab(`experience-detail-featured-${expId}`)} onNavigate={setCurrentTab} />;
    }

    if (currentTab.startsWith('embroidery-map-detail-') && currentTab !== 'embroidery-map-detail') {
      const expId = currentTab.replace('embroidery-map-detail-', '');
      return <EmbroideryMapDetail onBack={() => setCurrentTab(`experience-detail-${expId}`)} onNavigate={setCurrentTab} />;
    }

    switch (currentTab) {
      case 'home':
        return <HomePage onNavigate={setCurrentTab} />;
      case 'showcase':
        return <ShowcasePage onNavigate={setCurrentTab} />;
      case 'embroidery-map-detail':
        return <EmbroideryMapDetail onBack={() => setCurrentTab('home')} onNavigate={setCurrentTab} />;
      case 'my-reservations':
        return <MyReservations onBack={() => setCurrentTab('home')} onNavigate={setCurrentTab} />;
      case 'featured-experiences':
        return <FeaturedExperiences onBack={() => setCurrentTab('home')} onNavigate={setCurrentTab} />;
      case 'booking-confirm':
        return <BookingConfirm onBack={() => setCurrentTab('experience-detail')} onNavigate={setCurrentTab} />;
      case 'chat':
        return <Chat onBack={() => setCurrentTab('notifications')} />;
      case 'master-review-detail':
        return <MasterReviewDetail onBack={() => setCurrentTab('notifications')} />;
      case 'event-1':
        return <EventDetail eventId="1" onBack={() => setCurrentTab('profile')} />;
      case 'event-2':
        return <EventDetail eventId="2" onBack={() => setCurrentTab('profile')} />;
      case 'artwork-1':
        return <ArtworkDetail artworkId="1" onBack={() => setCurrentTab('profile')} onNavigate={setCurrentTab} />;
      case 'artwork-1-from-gallery':
        return <ArtworkDetail artworkId="1" onBack={() => setCurrentTab('my-artworks-waterfall')} onNavigate={setCurrentTab} />;
      case 'artwork-2':
        return <ArtworkDetail artworkId="2" onBack={() => setCurrentTab('profile')} onNavigate={setCurrentTab} />;
      case 'artwork-2-from-gallery':
        return <ArtworkDetail artworkId="2" onBack={() => setCurrentTab('my-artworks-waterfall')} onNavigate={setCurrentTab} />;
      case 'artwork-comments-1':
        return <ArtworkComments artworkId="1" onBack={() => setCurrentTab('artwork-1')} />;
      case 'artwork-comments-2':
        return <ArtworkComments artworkId="2" onBack={() => setCurrentTab('artwork-2')} />;
      case 'interest-tags':
        return <InterestTags onBack={() => setCurrentTab('profile')} />;
      case 'privacy-settings':
        return <PrivacySettings onBack={() => setCurrentTab('profile')} />;
      case 'help-support':
        return <HelpSupport onBack={() => setCurrentTab('profile')} onNavigate={setCurrentTab} />;
      case 'following-list':
        return <FollowList initialTab="following" onBack={() => setCurrentTab('profile')} />;
      case 'followers-list':
        return <FollowList initialTab="followers" onBack={() => setCurrentTab('profile')} />;
      case 'my-artworks-waterfall':
        return <MyArtworksWaterfall onBack={() => setCurrentTab('profile')} onNavigate={setCurrentTab} />;
      case 'my-events-waterfall':
        return <MyEventsWaterfall onBack={() => setCurrentTab('profile')} onNavigate={setCurrentTab} />;
      case 'edit-profile':
        return <EditProfile onBack={() => setCurrentTab('profile')} onSaveComplete={() => setCurrentTab('profile')} />;
      case 'match':
        return <MatchPage onNavigate={setCurrentTab} />;
      case 'notifications':
        return <NotificationsPage onNavigate={setCurrentTab} />;
      case 'system-notifications':
        return <SystemNotifications onBack={() => setCurrentTab('notifications')} onNavigate={setCurrentTab} />;
      case 'interactive-messages':
        return <InteractiveMessages onBack={() => setCurrentTab('notifications')} />;
      case 'comments-messages':
        return <CommentsMessages onBack={() => setCurrentTab('notifications')} />;
      case 'profile':
        return <ProfilePage onNavigate={setCurrentTab} />;
      default:
        return <HomePage onNavigate={setCurrentTab} />;
    }
  };

  const resolveActiveNavTab = (tab: string) => {
    if (
      ['my-reservations', 'reservation-detail', 'reservation-detail-1', 'reservation-detail-2', 'reservation-detail-home-1', 'reservation-detail-home-2', 'featured-experiences', 'booking-confirm', 'home'].includes(tab) || 
      tab.startsWith('experience-detail') || 
      tab.startsWith('booking-confirm-') || 
      tab.startsWith('embroidery-map-detail-') || 
      (tab.startsWith('chat-') && tab !== 'chat')
    ) {
      return 'home';
    }
    if ([
      'system-notifications',
      'master-review-detail',
      'interactive-messages',
      'comments-messages',
      'notifications',
      'chat'
    ].includes(tab)) {
      return 'notifications';
    }
    if (['event-1', 'event-2', 'artwork-1', 'artwork-1-from-gallery', 'artwork-2', 'artwork-2-from-gallery', 'artwork-comments-1', 'artwork-comments-2', 'interest-tags', 'privacy-settings', 'help-support', 'profile', 'following-list', 'followers-list', 'my-artworks-waterfall', 'my-events-waterfall', 'edit-profile'].includes(tab)) {
      return 'profile';
    }
    return tab;
  };

  const activeNavTab = resolveActiveNavTab(currentTab);

  if (currentTab === 'all-screens') {
    return <AllScreens />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">

      <div className="w-full h-[100dvh] sm:h-[850px] max-w-[400px] sm:rounded-[40px] shadow-2xl relative bg-background-page overflow-hidden flex flex-col sm:border-[8px] sm:border-gray-900">
        
        {/* Safe Area Top Notch Simulation removed to prevent overlapping black blocks */}

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-hidden relative">
          {renderContent()}
        </div>

        {/* Fixed Bottom Navigation */}
        {['home', 'showcase', 'match', 'notifications', 'profile'].includes(currentTab) && (
          <BottomNav currentTab={activeNavTab} onChange={setCurrentTab} />
        )}
      </div>
    </div>
  );
}

