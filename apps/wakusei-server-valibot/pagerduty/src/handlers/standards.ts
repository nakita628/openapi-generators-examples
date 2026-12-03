import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      resource_type: v.optional(v.literal('technical_service')),
    }),
  )
  .output(v.partial(v.object({ standards: v.array(StandardSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStandardsId = os
  .route({
    method: 'PUT',
    path: '/standards/{id}',
    tags: ['Standards'],
    summary: 'Update a standard',
    description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      resource_type: v.literal('technical_services'),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.partial(v.object({ resources: v.array(StandardAppliedSchema) })))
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
  .input(v.object({ id: v.string(), resource_type: v.literal('technical_services') }))
  .output(StandardAppliedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
