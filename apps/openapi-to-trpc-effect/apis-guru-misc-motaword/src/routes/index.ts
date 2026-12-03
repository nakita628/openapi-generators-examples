import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { asyncRouter } from './async'
import { blogsRouter } from './blogs'
import { cacheRouter } from './cache'
import { commissionsRouter } from './commissions'
import { continuousProjectsRouter } from './continuous-projects'
import { corporateRouter } from './corporate'
import { corporatesRouter } from './corporates'
import { deleteAccountRouter } from './delete-account'
import { documentsRouter } from './documents'
import { downgradeProofreaderRouter } from './downgrade-proofreader'
import { earningsRouter } from './earnings'
import { formatsRouter } from './formats'
import { freezeAccountRouter } from './freeze-account'
import { glossaryRouter } from './glossary'
import { integrationsRouter } from './integrations'
import { invitationRouter } from './invitation'
import { languagesRouter } from './languages'
import { locationRouter } from './location'
import { makeProofreaderRouter } from './make-proofreader'
import { meRouter } from './me'
import { mlRouter } from './ml'
import { notificationsRouter } from './notifications'
import { pamRouter } from './pam'
import { passwordRouter } from './password'
import { paymentRouter } from './payment'
import { permissionsRouter } from './permissions'
import { profilePictureRouter } from './profile-picture'
import { projectsRouter } from './projects'
import { reportsRouter } from './reports'
import { resendEmailConfirmationRouter } from './resend-email-confirmation'
import { responsivityRouter } from './responsivity'
import { searchRouter } from './search'
import { statsRouter } from './stats'
import { stringsRouter } from './strings'
import { styleguideRouter } from './styleguide'
import { surveysRouter } from './surveys'
import { swaggerRouter } from './swagger'
import { tokenRouter } from './token'
import { unfreezeAccountRouter } from './unfreeze-account'
import { userGroupsRouter } from './user-groups'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  async: asyncRouter,
  blogs: blogsRouter,
  cache: cacheRouter,
  commissions: commissionsRouter,
  continuousProjects: continuousProjectsRouter,
  corporate: corporateRouter,
  corporates: corporatesRouter,
  deleteAccount: deleteAccountRouter,
  documents: documentsRouter,
  downgradeProofreader: downgradeProofreaderRouter,
  earnings: earningsRouter,
  formats: formatsRouter,
  freezeAccount: freezeAccountRouter,
  glossary: glossaryRouter,
  integrations: integrationsRouter,
  invitation: invitationRouter,
  languages: languagesRouter,
  location: locationRouter,
  makeProofreader: makeProofreaderRouter,
  me: meRouter,
  ml: mlRouter,
  notifications: notificationsRouter,
  pam: pamRouter,
  password: passwordRouter,
  payment: paymentRouter,
  permissions: permissionsRouter,
  profilePicture: profilePictureRouter,
  projects: projectsRouter,
  reports: reportsRouter,
  resendEmailConfirmation: resendEmailConfirmationRouter,
  responsivity: responsivityRouter,
  search: searchRouter,
  stats: statsRouter,
  strings: stringsRouter,
  styleguide: styleguideRouter,
  surveys: surveysRouter,
  swagger: swaggerRouter,
  token: tokenRouter,
  unfreezeAccount: unfreezeAccountRouter,
  userGroups: userGroupsRouter,
  users: usersRouter,
})
