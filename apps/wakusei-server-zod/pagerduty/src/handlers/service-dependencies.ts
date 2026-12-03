import { os } from '@orpc/server'
import * as z from 'zod'

export const postServiceDependenciesAssociate = os
  .route({
    method: 'POST',
    path: '/service_dependencies/associate',
    tags: ['Service Dependencies'],
    summary: 'Associate service dependencies',
    description:
      'Create new dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nA service can have a maximum of 2,000 dependencies with a depth limit of 100. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'An array of service relationships that were successfully associated.',
  })
  .input(
    z.object({
      relationships: z
        .array(
          z.object({
            supporting_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description: 'The reference to the service that supports the dependent service.',
              })
              .exactOptional(),
            dependent_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description:
                  'The reference to the service that is dependent on the supporting service.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of all service dependencies to be created.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      relationships: z
        .array(
          z.object({
            supporting_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description: 'The reference to the service that supports the technical service.',
              })
              .exactOptional(),
            dependent_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description:
                  'The reference to the service that is dependent on the technical service.',
              })
              .exactOptional(),
            id: z.string().exactOptional(),
            type: z.string().exactOptional(),
          }),
        )
        .meta({ description: "List of all the technical service's dependencies" })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceDependenciesBusinessServicesId = os
  .route({
    method: 'GET',
    path: '/service_dependencies/business_services/{id}',
    tags: ['Service Dependencies'],
    summary: 'Get Business Service dependencies',
    description:
      'Get all immediate dependencies of any Business Service.\n\nBusiness Services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'An array of service relationships.',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      relationships: z
        .array(
          z.object({
            supporting_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description: 'The reference to the service that supports the Business Service.',
              })
              .exactOptional(),
            dependent_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description:
                  'The reference to the service that is dependent on the Business Service.',
              })
              .exactOptional(),
            id: z.string().exactOptional(),
            type: z.string().exactOptional(),
          }),
        )
        .meta({ description: "List of all the Business Service's dependencies." })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceDependenciesDisassociate = os
  .route({
    method: 'POST',
    path: '/service_dependencies/disassociate',
    tags: ['Service Dependencies'],
    summary: 'Disassociate service dependencies',
    description:
      'Disassociate dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'An array of service relationships that were successfully disassociated.',
  })
  .input(
    z.object({
      relationships: z
        .array(
          z.object({
            supporting_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description: 'The reference to the service that supports the dependent service.',
              })
              .exactOptional(),
            dependent_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description:
                  'The reference to the service that is dependent on the supporting service.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of all service dependencies to be deleted.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      relationships: z
        .array(
          z.object({
            supporting_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description: 'The reference to the service that supports the technical service.',
              })
              .exactOptional(),
            dependent_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description:
                  'The reference to the service that is dependent on the technical service.',
              })
              .exactOptional(),
            id: z.string().exactOptional(),
            type: z.string().exactOptional(),
          }),
        )
        .meta({ description: "List of all the technical service's dependencies" })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceDependenciesTechnicalServicesId = os
  .route({
    method: 'GET',
    path: '/service_dependencies/technical_services/{id}',
    tags: ['Service Dependencies'],
    summary: 'Get technical service dependencies',
    description:
      'Get all immediate dependencies of any technical service.\nTechnical services are also known as `services`.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'An array of service relationships.',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      relationships: z
        .array(
          z.object({
            supporting_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description: 'The reference to the service that supports the technical service.',
              })
              .exactOptional(),
            dependent_service: z
              .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
              .meta({
                description:
                  'The reference to the service that is dependent on the technical service.',
              })
              .exactOptional(),
            id: z.string().exactOptional(),
            type: z.string().exactOptional(),
          }),
        )
        .meta({ description: "List of all the technical service's dependencies" })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
