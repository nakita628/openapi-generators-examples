import { os } from '@orpc/server'
import { CommPrefsInputSchema } from '../components'

export const postSetupCommPrefs = os
  .route({
    method: 'POST',
    path: '/setup_comm_prefs',
    tags: ['internal'],
    summary: 'setup communications preferences',
    successDescription: 'communication preferences saved successfully',
  })
  .input(CommPrefsInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
