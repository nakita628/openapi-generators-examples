import { os } from '@orpc/server'

export const postEmulationOutput = os
  .route({
    method: 'POST',
    path: '/emulation-output',
    description: 'try to get the emulation output after unpacking the file',
    successDescription: 'emulation output after unpacking the file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
