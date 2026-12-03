import { os } from '@orpc/server'

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    tags: ['Files'],
    summary:
      'Uploads a temporary file (ie. for XML import). Returns token which can be used in other API calls.',
    description:
      'When a file is required by an operation (ie. task creation) it must be uploaded previously to the API.\nUploading a file will result in a file token, which can be used to reference this file in other API calls.\n Each file must be uploaded separately.\n Keep in mind that file token has limited validity (ie. 10 minutes).\n Therefore files must be uploaded just before issuing API call which reference them.\n',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
