import { oc } from '@orpc/contract'
import { PerfectpdfApiBodySchema } from './components'

export const contract = {
  postPerfectpdfApi: oc
    .route({
      method: 'POST',
      path: '/perfectpdf/api',
      summary: 'Returns PDF document.',
      successDescription: 'Either a PDF document or an error message',
    })
    .input(PerfectpdfApiBodySchema),
}
