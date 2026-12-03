import { oc } from '@orpc/contract'
import { TranslateRequestSchema, TranslateResponseSchema } from './components'

export const contract = {
  postTranslate: oc
    .route({
      method: 'POST',
      path: '/translate',
      tags: ['language'],
      description: 'Translates input text inot a given language.',
    })
    .input(TranslateRequestSchema)
    .output(TranslateResponseSchema),
}
