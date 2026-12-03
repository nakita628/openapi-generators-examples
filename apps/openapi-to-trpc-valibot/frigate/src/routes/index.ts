import { initTRPC } from '@trpc/server'
import { analyticsRouter } from './analytics'
import { authRouter } from './auth'
import { profileRouter } from './profile'
import { logoutRouter } from './logout'
import { loginRouter } from './login'
import { usersRouter } from './users'
import { go2rtcRouter } from './go2rtc'
import { ffprobeRouter } from './ffprobe'
import { keyframeAnalysisRouter } from './keyframe-analysis'
import { reolinkRouter } from './reolink'
import { onvifRouter } from './onvif'
import { camerasRouter } from './cameras'
import { cameraRouter } from './camera'
import { chatRouter } from './chat'
import { vlmRouter } from './vlm'
import { facesRouter } from './faces'
import { lprRouter } from './lpr'
import { reindexRouter } from './reindex'
import { audioRouter } from './audio'
import { classificationRouter } from './classification'
import { reviewRouter } from './review'
import { reviewIdsRouter } from './review-ids'
import { reviewsRouter } from './reviews'
import { rootRouter } from './root'
import { configRouter } from './config'
import { versionRouter } from './version'
import { statsRouter } from './stats'
import { metricsRouter } from './metrics'
import { genaiRouter } from './genai'
import { profilesRouter } from './profiles'
import { ffmpegRouter } from './ffmpeg'
import { vainfoRouter } from './vainfo'
import { nvinfoRouter } from './nvinfo'
import { logsRouter } from './logs'
import { restartRouter } from './restart'
import { mediaRouter } from './media'
import { labelsRouter } from './labels'
import { subLabelsRouter } from './sub-labels'
import { categorizedObjectNamesRouter } from './categorized-object-names'
import { audioLabelsRouter } from './audio-labels'
import { plusRouter } from './plus'
import { recognizedLicensePlatesRouter } from './recognized-license-plates'
import { timelineRouter } from './timeline'
import { previewRouter } from './preview'
import { notificationsRouter } from './notifications'
import { exportsRouter } from './exports'
import { casesRouter } from './cases'
import { jobsRouter } from './jobs'
import { exportRouter } from './export'
import { hardwareRouter } from './hardware'
import { noticesRouter } from './notices'
import { eventsRouter } from './events'
import { eventIdsRouter } from './event-ids'
import { descriptionRouter } from './description'
import { triggerRouter } from './trigger'
import { triggersRouter } from './triggers'
import { vodRouter } from './vod'
import { recordingsRouter } from './recordings'
import { debugReplayRouter } from './debug-replay'

const t = initTRPC.create()

export const appRouter = t.router({
  analytics: analyticsRouter,
  auth: authRouter,
  profile: profileRouter,
  logout: logoutRouter,
  login: loginRouter,
  users: usersRouter,
  go2rtc: go2rtcRouter,
  ffprobe: ffprobeRouter,
  keyframeAnalysis: keyframeAnalysisRouter,
  reolink: reolinkRouter,
  onvif: onvifRouter,
  cameras: camerasRouter,
  camera: cameraRouter,
  chat: chatRouter,
  vlm: vlmRouter,
  faces: facesRouter,
  lpr: lprRouter,
  reindex: reindexRouter,
  audio: audioRouter,
  classification: classificationRouter,
  review: reviewRouter,
  reviewIds: reviewIdsRouter,
  reviews: reviewsRouter,
  root: rootRouter,
  config: configRouter,
  version: versionRouter,
  stats: statsRouter,
  metrics: metricsRouter,
  genai: genaiRouter,
  profiles: profilesRouter,
  ffmpeg: ffmpegRouter,
  vainfo: vainfoRouter,
  nvinfo: nvinfoRouter,
  logs: logsRouter,
  restart: restartRouter,
  media: mediaRouter,
  labels: labelsRouter,
  subLabels: subLabelsRouter,
  categorizedObjectNames: categorizedObjectNamesRouter,
  audioLabels: audioLabelsRouter,
  plus: plusRouter,
  recognizedLicensePlates: recognizedLicensePlatesRouter,
  timeline: timelineRouter,
  preview: previewRouter,
  notifications: notificationsRouter,
  exports: exportsRouter,
  cases: casesRouter,
  jobs: jobsRouter,
  export: exportRouter,
  hardware: hardwareRouter,
  notices: noticesRouter,
  events: eventsRouter,
  eventIds: eventIdsRouter,
  description: descriptionRouter,
  trigger: triggerRouter,
  triggers: triggersRouter,
  vod: vodRouter,
  recordings: recordingsRouter,
  debugReplay: debugReplayRouter,
})
