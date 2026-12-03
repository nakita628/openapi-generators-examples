import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  LocationsSchema,
  OsBrowsersSchema,
  OsDevicesSchema,
  ProfilesSchema,
  ResolutionsSchema,
  ScreenshotPayloadSchema,
  ScreenshotTestResponseSchema,
  StartScreenshotSuccessSchema,
  StopScreenshotSuccessSchema,
  ZippedScreenshotsSuccessSchema,
} from './components'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['Start Screenshot Test'],
      summary: 'Start Screenshot Test',
      description: 'Start Screenshot Test',
      successDescription: 'successful operation',
    })
    .input(ScreenshotPayloadSchema)
    .output(StartScreenshotSuccessSchema),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/devices',
      tags: ['Get Devices'],
      summary: 'Fetch all available device combinations.',
      description: 'Fetch all os devices combinations available on lambdatest platform.',
      successDescription: 'successful operation',
    })
    .input(z.object({ os: z.string().exactOptional() }))
    .output(OsDevicesSchema),
  getLocations: oc
    .route({
      method: 'GET',
      path: '/locations',
      tags: ['Get Locations'],
      summary: 'Fetch Locations',
      description: 'Fetch list of available Geolocations',
      successDescription: 'successful operation',
    })
    .output(LocationsSchema),
  getOsBrowsers: oc
    .route({
      method: 'GET',
      path: '/os-browsers',
      tags: ['Get OS-Browsers'],
      summary: 'Fetch all available os-browser combinations.',
      description: 'Fetch all os browsers combinations available on lambdatest platform.',
      successDescription: 'successful operation',
    })
    .input(z.object({ os: z.string().exactOptional() }))
    .output(OsBrowsersSchema),
  getProfiles: oc
    .route({
      method: 'GET',
      path: '/profiles',
      tags: ['Get Profiles'],
      summary: 'Fetch login profiles',
      description: 'Fetch login profiles',
      successDescription: 'successful operation',
    })
    .output(ProfilesSchema),
  getResolutions: oc
    .route({
      method: 'GET',
      path: '/resolutions',
      tags: ['Get Resolutions'],
      summary: 'Fetch all available resolution on different OS',
      description: 'Fetch all available resolution on different OS',
      successDescription: 'successful operation',
    })
    .output(ResolutionsSchema),
  putStopTestId: oc
    .route({
      method: 'PUT',
      path: '/stop/{test_id}',
      tags: ['Stop Screenshot Test'],
      summary: 'Stop specified screenshot test',
      description: 'Stop specified screenshot test',
      successDescription: 'successful operation',
    })
    .input(z.object({ test_id: z.string() }))
    .output(StopScreenshotSuccessSchema),
  getTestId: oc
    .route({
      method: 'GET',
      path: '/{test_id}',
      tags: ['Get Screenshots'],
      summary: 'Fetch specified screenshot details',
      description: 'To fetch specified screenshot details',
      successDescription: 'successful operation',
    })
    .input(z.object({ test_id: z.string() }))
    .output(ScreenshotTestResponseSchema),
  getTestIdZip: oc
    .route({
      method: 'GET',
      path: '/{test_id}/zip',
      tags: ['Get Zipped Screenshots'],
      summary: 'Fetch Zipped Screenshots',
      description: 'Fetch Zipped Screenshots',
      successDescription: 'successful operation',
    })
    .input(z.object({ test_id: z.string() }))
    .output(ZippedScreenshotsSuccessSchema),
}
