import { os } from '@orpc/server'
import { type } from 'arktype'
import { StandardAppliedSchema, StandardSchema } from '../components'

export const getStandards = os
  .route({
    method: 'GET',
    path: '/standards',
    tags: ['Standards'],
    summary: 'List Standards',
    description: 'Get all standards of an account.\n\nScoped OAuth requires: `standards.read`\n',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_type?': type("'technical_service'"),
    }),
  )
  .output(type({ 'standards?': type(StandardSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStandardsId = os
  .route({
    method: 'PUT',
    path: '/standards/{id}',
    tags: ['Standards'],
    summary: 'Update a standard',
    description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
  })
  .input(type({ id: type('string') }))
  .output(StandardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStandardsScoresResourceType = os
  .route({
    method: 'GET',
    path: '/standards/scores/{resource_type}',
    tags: ['Standards'],
    summary: "List resources' standards scores",
    description:
      'List standards applied to a set of resources\n\nScoped OAuth requires: `standards.read`\n',
  })
  .input(
    type({
      resource_type: type("'technical_services'"),
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'resources?': type(StandardAppliedSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStandardsScoresResourceTypeId = os
  .route({
    method: 'GET',
    path: '/standards/scores/{resource_type}/{id}',
    tags: ['Standards'],
    summary: "List a resource's standards scores",
    description:
      'List standards applied to a specific resource\n\nScoped OAuth requires: `standards.read`\n',
  })
  .input(type({ id: type('string'), resource_type: type("'technical_services'") }))
  .output(StandardAppliedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
