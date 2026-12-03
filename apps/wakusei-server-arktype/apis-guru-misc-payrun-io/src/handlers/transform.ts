import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ TransformDefinitionId: type('string') }))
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
    type({
      TransformDefinitionId: type('string'),
      'TransformDefinition?': type({
        'Active?': type('boolean').describe("The transform definitions' active"),
        'ContentType?': type('string').describe("The transform definitions' content type"),
        'Definition?': type('string').describe("The transform definitions' definition"),
        'DefinitionType?': type('string').describe("The transform definitions' definition type"),
        'Readonly?': type('boolean').describe("The transform definitions' readonly"),
        'SupportedReports?': type('string').describe(
          "The transform definitions' supported reports",
        ),
        'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The transform definitions' tax year",
        ),
        'Title?': type('string').describe("The transform definitions' title"),
        'Version?': type('string').describe("The transform definitions' version"),
      }),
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
  .input(type({ TransformDefinitionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
