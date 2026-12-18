import * as React from "react";
import * as Hero from "@heroicons/react/24/outline";

type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  absoluteStrokeWidth?: boolean;
};

function icon(Component: React.ComponentType<React.SVGProps<SVGSVGElement>>) {
  function PanelIcon({ size = 20, absoluteStrokeWidth: _absoluteStrokeWidth, ...props }: IconProps) {
    return <Component width={size} height={size} strokeWidth={1.7} aria-hidden="true" {...props} />;
  }
  PanelIcon.displayName = Component.displayName || "PanelIcon";
  return PanelIcon;
}

export const Activity = icon(Hero.PresentationChartLineIcon);
export const AlertCircle = icon(Hero.ExclamationCircleIcon);
export const AlertTriangle = icon(Hero.ExclamationTriangleIcon);
export const ArrowLeft = icon(Hero.ArrowLeftIcon);
export const ArrowRight = icon(Hero.ArrowRightIcon);
export const Award = icon(Hero.TrophyIcon);
export const Ban = icon(Hero.NoSymbolIcon);
export const BarChart2 = icon(Hero.ChartBarIcon);
export const BarChart3 = icon(Hero.ChartBarSquareIcon);
export const Bell = icon(Hero.BellIcon);
export const Bolt = icon(Hero.BoltIcon);
export const Briefcase = icon(Hero.BriefcaseIcon);
export const Calendar = icon(Hero.CalendarDaysIcon);
export const Camera = icon(Hero.CameraIcon);
export const Check = icon(Hero.CheckIcon);
export const CheckCheck = icon(Hero.CheckBadgeIcon);
export const CheckCircle = icon(Hero.CheckCircleIcon);
export const ChevronRight = icon(Hero.ChevronRightIcon);
export const Circle = icon(Hero.MinusCircleIcon);
export const Clipboard = icon(Hero.ClipboardDocumentListIcon);
export const Clock = icon(Hero.ClockIcon);
export const Copy = icon(Hero.DocumentDuplicateIcon);
export const Download = icon(Hero.ArrowDownTrayIcon);
export const Edit = icon(Hero.PencilSquareIcon);
export const Edit2 = icon(Hero.PencilSquareIcon);
export const ExternalLink = icon(Hero.ArrowTopRightOnSquareIcon);
export const Eye = icon(Hero.EyeIcon);
export const EyeOff = icon(Hero.EyeSlashIcon);
export const FileText = icon(Hero.DocumentTextIcon);
export const Filter = icon(Hero.FunnelIcon);
export const History = icon(Hero.QueueListIcon);
export const Info = icon(Hero.InformationCircleIcon);
export const LayoutDashboard = icon(Hero.Squares2X2Icon);
export const Lightbulb = icon(Hero.LightBulbIcon);
export const Loader2 = icon(Hero.ArrowPathIcon);
export const Lock = icon(Hero.LockClosedIcon);
export const LogOut = icon(Hero.ArrowRightOnRectangleIcon);
export const Mail = icon(Hero.EnvelopeIcon);
export const MailOpen = icon(Hero.EnvelopeOpenIcon);
export const MapPin = icon(Hero.MapPinIcon);
export const Menu = icon(Hero.Bars3Icon);
export const MessageCircle = icon(Hero.ChatBubbleLeftRightIcon);
export const MessageSquare = icon(Hero.ChatBubbleBottomCenterTextIcon);
export const Palette = icon(Hero.SwatchIcon);
export const Phone = icon(Hero.PhoneIcon);
export const Plus = icon(Hero.PlusIcon);
export const Power = icon(Hero.PowerIcon);
export const RefreshCw = icon(Hero.ArrowPathIcon);
export const Save = icon(Hero.ArrowDownOnSquareIcon);
export const Search = icon(Hero.MagnifyingGlassIcon);
export const Send = icon(Hero.PaperAirplaneIcon);
export const Settings = icon(Hero.Cog6ToothIcon);
export const Shield = icon(Hero.ShieldCheckIcon);
export const Smartphone = icon(Hero.DevicePhoneMobileIcon);
export const Sparkles = icon(Hero.SparklesIcon);
export const Star = icon(Hero.StarIcon);
export const StarOff = icon(Hero.NoSymbolIcon);
export const StickyNote = icon(Hero.DocumentTextIcon);
export const Tag = icon(Hero.TagIcon);
export const Trash2 = icon(Hero.TrashIcon);
export const TrendingDown = icon(Hero.ArrowTrendingDownIcon);
export const TrendingUp = icon(Hero.ArrowTrendingUpIcon);
export const Upload = icon(Hero.ArrowUpTrayIcon);
export const User = icon(Hero.UserIcon);
export const UserCheck = icon(Hero.CheckBadgeIcon);
export const UserX = icon(Hero.UserMinusIcon);
export const Users = icon(Hero.UserGroupIcon);
export const Video = icon(Hero.VideoCameraIcon);
export const X = icon(Hero.XMarkIcon);
export const XCircle = icon(Hero.XCircleIcon);
