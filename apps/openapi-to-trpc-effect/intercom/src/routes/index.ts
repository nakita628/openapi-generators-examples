import { initTRPC } from '@trpc/server'
import { meRouter } from './me'
import { macrosRouter } from './macros'
import { adminsRouter } from './admins'
import { officeHoursSchedulesRouter } from './office-hours-schedules'
import { aiRouter } from './ai'
import { articlesRouter } from './articles'
import { awayStatusReasonsRouter } from './away-status-reasons'
import { audiencesRouter } from './audiences'
import { exportRouter } from './export'
import { downloadRouter } from './download'
import { finRouter } from './fin'
import { helpCenterRouter } from './help-center'
import { internalArticlesRouter } from './internal-articles'
import { foldersRouter } from './folders'
import { ipAllowlistRouter } from './ip-allowlist'
import { companiesRouter } from './companies'
import { contactsRouter } from './contacts'
import { contentRouter } from './content'
import { contentSnippetsRouter } from './content-snippets'
import { dynamicContentsRouter } from './dynamic-contents'
import { conversationsRouter } from './conversations'
import { customObjectInstancesRouter } from './custom-object-instances'
import { dataAttributesRouter } from './data-attributes'
import { dataConnectorsRouter } from './data-connectors'
import { eventsRouter } from './events'
import { jobsRouter } from './jobs'
import { messagesRouter } from './messages'
import { newsRouter } from './news'
import { notesRouter } from './notes'
import { segmentsRouter } from './segments'
import { subscriptionTypesRouter } from './subscription-types'
import { phoneCallRedirectsRouter } from './phone-call-redirects'
import { callsRouter } from './calls'
import { tagsRouter } from './tags'
import { teamsRouter } from './teams'
import { ticketStatesRouter } from './ticket-states'
import { ticketTypesRouter } from './ticket-types'
import { ticketsRouter } from './tickets'
import { visitorsRouter } from './visitors'
import { brandsRouter } from './brands'
import { emailsRouter } from './emails'
import { finVoiceRouter } from './fin-voice'

const t = initTRPC.create()

export const appRouter = t.router({
  me: meRouter,
  macros: macrosRouter,
  admins: adminsRouter,
  officeHoursSchedules: officeHoursSchedulesRouter,
  ai: aiRouter,
  articles: articlesRouter,
  awayStatusReasons: awayStatusReasonsRouter,
  audiences: audiencesRouter,
  export: exportRouter,
  download: downloadRouter,
  fin: finRouter,
  helpCenter: helpCenterRouter,
  internalArticles: internalArticlesRouter,
  folders: foldersRouter,
  ipAllowlist: ipAllowlistRouter,
  companies: companiesRouter,
  contacts: contactsRouter,
  content: contentRouter,
  contentSnippets: contentSnippetsRouter,
  dynamicContents: dynamicContentsRouter,
  conversations: conversationsRouter,
  customObjectInstances: customObjectInstancesRouter,
  dataAttributes: dataAttributesRouter,
  dataConnectors: dataConnectorsRouter,
  events: eventsRouter,
  jobs: jobsRouter,
  messages: messagesRouter,
  news: newsRouter,
  notes: notesRouter,
  segments: segmentsRouter,
  subscriptionTypes: subscriptionTypesRouter,
  phoneCallRedirects: phoneCallRedirectsRouter,
  calls: callsRouter,
  tags: tagsRouter,
  teams: teamsRouter,
  ticketStates: ticketStatesRouter,
  ticketTypes: ticketTypesRouter,
  tickets: ticketsRouter,
  visitors: visitorsRouter,
  brands: brandsRouter,
  emails: emailsRouter,
  finVoice: finVoiceRouter,
})
