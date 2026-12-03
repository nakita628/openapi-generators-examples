import { os } from '@orpc/server'
import * as v from 'valibot'
import { TransformDefinitionSchema } from '../components'

export const getTransformTransformDefinitionId = os
  .route({
    method: 'GET',
    path: '/Transform/{TransformDefinitionId}',
    tags: ['Reports'],
    summary: 'Get the transform definition',
    description: 'Returns the specified transform definition from the authroised application',
    successDescription: 'The transform definition object.',
  })
  .input(v.object({ TransformDefinitionId: v.string() }))
  .output(TransformDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransformTransformDefinitionId = os
  .route({
    method: 'PUT',
    path: '/Transform/{TransformDefinitionId}',
    tags: ['Reports'],
    summary: 'Updates a transform definition',
    description: 'Updates the existing specified transform definition object',
    successDescription: 'The transform definition object.',
  })
  .input(
    v.object({
      TransformDefinitionId: v.string(),
      TransformDefinition: v.optional(
        v.partial(
          v.object({
            Active: v.pipe(v.boolean(), v.description("The transform definitions' active")),
            ContentType: v.pipe(
              v.string(),
              v.description("The transform definitions' content type"),
            ),
            Definition: v.pipe(v.string(), v.description("The transform definitions' definition")),
            DefinitionType: v.pipe(
              v.string(),
              v.description("The transform definitions' definition type"),
            ),
            Readonly: v.pipe(v.boolean(), v.description("The transform definitions' readonly")),
            SupportedReports: v.pipe(
              v.string(),
              v.description("The transform definitions' supported reports"),
            ),
            TaxYear: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description("The transform definitions' tax year"),
            ),
            Title: v.pipe(v.string(), v.description("The transform definitions' title")),
            Version: v.pipe(v.string(), v.description("The transform definitions' version")),
          }),
        ),
      ),
    }),
  )
  .output(TransformDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransformTransformDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/Transform/{TransformDefinitionId}',
    tags: ['Reports'],
    summary: 'Deletes a transform definition',
    description: 'Delete the specified transform definition',
    successStatus: 204,
  })
  .input(v.object({ TransformDefinitionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
