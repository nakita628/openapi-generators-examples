import { os } from '@orpc/server'
import { DeviceFeaturesSchema, DeviceInfoSchema } from '../components'

export const postDeviceDetect = os
  .route({
    method: 'POST',
    path: '/device/detect',
    tags: ['device'],
    summary: 'Detect iot device by service banners and mac address',
    description:
      'Use device service banners and mac address captured by your network port scanner, vulnerability assessment or asset discovery tools to detect device maker, model and firmware information',
    successDescription: 'Successful Response',
  })
  .input(DeviceFeaturesSchema)
  .output(DeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
