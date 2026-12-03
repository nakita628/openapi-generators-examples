import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      active: z.stringbool().exactOptional(),
      resource_type: z.literal('technical_service').exactOptional(),
    }),
  )
  .output(z.object({ standards: z.array(StandardSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStandardsId = os
  .route({
    method: 'PUT',
    path: '/standards/{id}',
    tags: ['Standards'],
    summary: 'Update a standard',
    description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      resource_type: z.literal('technical_services'),
      ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({ resources: z.array(StandardAppliedSchema).exactOptional() }))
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
  .input(z.object({ id: z.string(), resource_type: z.literal('technical_services') }))
  .output(StandardAppliedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
