import React from 'react';
import HomePage from './Home';
import MatchPage from './Match';
import NotificationsPage from './Notifications';
import ProfilePage from './Profile';
import SystemNotifications from './SystemNotifications';
import InteractiveMessages from './InteractiveMessages';
import CommentsMessages from './CommentsMessages';
import MyReservations from './MyReservations';
import ReservationDetail from './ReservationDetail';
import FeaturedExperiences from './FeaturedExperiences';
import ExperienceDetail from './ExperienceDetail';
import BookingConfirm from './BookingConfirm';
import Chat from './Chat';
import MasterReviewDetail from './MasterReviewDetail';
import EventDetail from './EventDetail';
import ArtworkDetail from './ArtworkDetail';
import ArtworkComments from './ArtworkComments';
import InterestTags from './InterestTags';
import PrivacySettings from './PrivacySettings';
import HelpSupport from './HelpSupport';
import FollowList from './FollowList';
import MyArtworksWaterfall from './MyArtworksWaterfall';
import MyEventsWaterfall from './MyEventsWaterfall';
import EditProfile from './EditProfile';
import EmbroideryMapDetail from './EmbroideryMapDetail';
import ShowcasePage from './Showcase';
import BottomNav from '../components/BottomNav';

const MockWrapper = ({ children, hideNav = true, currentTab = 'home' }: { children: React.ReactNode, hideNav?: boolean, currentTab?: string }) => (
  <div className="w-[375px] h-[812px] bg-background-page overflow-hidden flex flex-col border border-border-default rounded-[40px] shadow-lg relative flex-shrink-0">
    <div className="hidden sm:flex absolute top-0 inset-x-0 h-6 bg-transparent z-[100] justify-center items-start pointer-events-none">
       <div className="w-32 h-6 bg-gray-900 rounded-b-2xl"></div>
    </div>
    <div className="flex-1 overflow-hidden relative">
      {children}
    </div>
    {!hideNav && <BottomNav currentTab={currentTab} onChange={() => {}} />}
  </div>
);

export default function AllScreens() {
  const dummyFn = () => {};

  const screens = [
    { name: '首页 (Home)', component: <MockWrapper hideNav={false} currentTab="home"><HomePage onNavigate={dummyFn} /></MockWrapper> },
    { name: '作品展 (Showcase)', component: <MockWrapper hideNav={false} currentTab="showcase"><ShowcasePage onNavigate={dummyFn} /></MockWrapper> },
    { name: '和·拍 (Match)', component: <MockWrapper hideNav={false} currentTab="match"><MatchPage onNavigate={dummyFn} /></MockWrapper> },
    { name: '消息 (Notifications)', component: <MockWrapper hideNav={false} currentTab="notifications"><NotificationsPage onNavigate={dummyFn} /></MockWrapper> },
    { name: '我的 (Profile)', component: <MockWrapper hideNav={false} currentTab="profile"><ProfilePage onNavigate={dummyFn} /></MockWrapper> },
    { name: '体验详情 (Experience Detail)', component: <MockWrapper><ExperienceDetail id="1" onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '地图导览 (Embroidery Map)', component: <MockWrapper><EmbroideryMapDetail onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '预约确认 (Booking Confirm)', component: <MockWrapper><BookingConfirm onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '预约详情 (Reservation Detail)', component: <MockWrapper><ReservationDetail id={1} initialSection="detail" onBack={dummyFn} /></MockWrapper> },
    { name: '我的预约 (My Reservations)', component: <MockWrapper><MyReservations onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '热门体验 (Featured)', component: <MockWrapper><FeaturedExperiences onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '聊天对话 (Chat - Partner)', component: <MockWrapper><Chat onBack={dummyFn} /></MockWrapper> },
    { name: '大师点评聊天 (Chat - Master)', component: <MockWrapper><Chat partner="master" onBack={dummyFn} /></MockWrapper> },
    { name: '大师点评详情 (Master Review)', component: <MockWrapper><MasterReviewDetail onBack={dummyFn} /></MockWrapper> },
    { name: '作品详情 (Artwork Detail)', component: <MockWrapper><ArtworkDetail artworkId="1" onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '作品评论 (Artwork Comments)', component: <MockWrapper><ArtworkComments artworkId="1" onBack={dummyFn} /></MockWrapper> },
    { name: '我的画廊 (My Gallery)', component: <MockWrapper><MyArtworksWaterfall onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '活动详情 (Event Detail)', component: <MockWrapper><EventDetail eventId="1" onBack={dummyFn} /></MockWrapper> },
    { name: '我的活动展 (My Events)', component: <MockWrapper><MyEventsWaterfall onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '系统通知 (System Notifications)', component: <MockWrapper><SystemNotifications onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '互动消息 (Interactive Msg)', component: <MockWrapper><InteractiveMessages onBack={dummyFn} /></MockWrapper> },
    { name: '评论消息 (Comment Msg)', component: <MockWrapper><CommentsMessages onBack={dummyFn} /></MockWrapper> },
    { name: '编辑资料 (Edit Profile)', component: <MockWrapper><EditProfile onBack={dummyFn} onSaveComplete={dummyFn} /></MockWrapper> },
    { name: '兴趣标签 (Interest Tags)', component: <MockWrapper><InterestTags onBack={dummyFn} /></MockWrapper> },
    { name: '隐私设置 (Privacy Settings)', component: <MockWrapper><PrivacySettings onBack={dummyFn} /></MockWrapper> },
    { name: '帮助与客服 (Help & Support)', component: <MockWrapper><HelpSupport onBack={dummyFn} onNavigate={dummyFn} /></MockWrapper> },
    { name: '关注/粉丝列表 (Follow List)', component: <MockWrapper><FollowList initialTab="following" onBack={dummyFn} /></MockWrapper> },
  ];

  return (
    <div className="absolute inset-0 bg-gray-100 p-10 overflow-auto overflow-x-auto w-screen h-screen">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">和·拍 App - 全页面高保真设计图 (Figma Export View)</h1>
        <p className="text-gray-500 mt-2">提示：可以按Cmd/Ctrl + - 缩小页面查看全景。此视图为纯展示视图，请勿在此进行交互测试。</p>
      </div>
      <div className="flex flex-wrap gap-12 items-start justify-start w-max">
        {screens.map((screen, idx) => (
          <div key={idx} className="flex flex-col items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-700 bg-white px-4 py-1.5 rounded-full shadow-sm">{screen.name}</h2>
            {screen.component}
          </div>
        ))}
      </div>
    </div>
  );
}
