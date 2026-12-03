import { os } from '@orpc/server'
import { AppDeviceIDRequestSchema, Example11Schema } from '../components'

export const postGetAppDeviceId = os
  .route({
    method: 'POST',
    path: '/get_app_device_id',
    tags: ['Device Info'],
    summary: 'App Device ID',
    description:
      'This gives "app device id", "certificate" and "signed data".  \nThe `app_id` in the request is mandatory and refers to Chromecast backdrop/screensaver app. It has to be set to `E8C28D3C`.  \n\nThe certificate is valid and issued by `Chromecast ICA 6 (Audio Assist), Google Inc`.\n\nNot sure what the other two are.',
  })
  .input(AppDeviceIDRequestSchema)
  .output(Example11Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
