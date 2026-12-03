import { os } from '@orpc/server'
import {
  CreateGUISessionAccessDetailsRequestSchema,
  CreateGUISessionAccessDetailsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateGUISessionAccessDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails',
    description:
      "<p>Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based NICE DCV session to the virtual computer's application. The secondary URL initiates a web-based NICE DCV session to the virtual computer's operating session. </p> <p>Use <code>StartGUISession</code> to open the session.</p>",
    successDescription: 'Success',
  })
  .input(CreateGUISessionAccessDetailsRequestSchema)
  .output(CreateGUISessionAccessDetailsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
