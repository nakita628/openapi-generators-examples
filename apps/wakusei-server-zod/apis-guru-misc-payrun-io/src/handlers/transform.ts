import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ TransformDefinitionId: z.string() }))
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
    z.object({
      TransformDefinitionId: z.string(),
      TransformDefinition: z
        .object({
          Active: z
            .boolean()
            .meta({ description: "The transform definitions' active" })
            .exactOptional(),
          ContentType: z
            .string()
            .meta({ description: "The transform definitions' content type" })
            .exactOptional(),
          Definition: z
            .string()
            .meta({ description: "The transform definitions' definition" })
            .exactOptional(),
          DefinitionType: z
            .string()
            .meta({ description: "The transform definitions' definition type" })
            .exactOptional(),
          Readonly: z
            .boolean()
            .meta({ description: "The transform definitions' readonly" })
            .exactOptional(),
          SupportedReports: z
            .string()
            .meta({ description: "The transform definitions' supported reports" })
            .exactOptional(),
          TaxYear: z
            .int32()
            .meta({ description: "The transform definitions' tax year" })
            .exactOptional(),
          Title: z
            .string()
            .meta({ description: "The transform definitions' title" })
            .exactOptional(),
          Version: z
            .string()
            .meta({ description: "The transform definitions' version" })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ TransformDefinitionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
