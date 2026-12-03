import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FindIPAddressById200ResponseSchema,
  FindIPAvailabilitiesCidrParameterSchema,
  IPAvailabilitiesListSchema,
} from '../components'

export const getIpsId = os
  .route({
    method: 'GET',
    path: '/ips/{id}',
    tags: ['IPAddresses'],
    summary: 'Retrieve an ip address',
    description: 'Returns a single ip address if the user has access.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(FindIPAddressById200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpsId = os
  .route({
    method: 'DELETE',
    path: '/ips/{id}',
    tags: ['IPAddresses'],
    summary: 'Unassign an ip address',
    description:
      'This call can be used to un-assign an IP assignment or delete\nan IP reservation.\n\nUn-assign an IP address record.\nUse the assignment UUID you\nget after attaching the IP. This will remove the relationship between an IP and the device or metal gateway and will make the IP address available to be assigned to another device, once the IP has been un-configured from the network.\n\nDelete an IP reservation.\nUse the reservation UUID you get after adding the IP to the project. This will permanently delete the IP block reservation from the project.\n',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpsId = os
  .route({
    method: 'PATCH',
    path: '/ips/{id}',
    tags: ['IPAddresses'],
    summary: 'Update an ip address',
    description: 'Update details about an ip address',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      details: z.string().exactOptional(),
      customdata: z.object({}).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    }),
  )
  .output(FindIPAddressById200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsIdAvailable = os
  .route({
    method: 'GET',
    path: '/ips/{id}/available',
    tags: ['IPAddresses'],
    summary: 'Retrieve all available subnets of a particular reservation',
    description: 'Provides a list of IP resevations for a single project.',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid(), cidr: FindIPAvailabilitiesCidrParameterSchema }))
  .output(IPAvailabilitiesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsIdCustomdata = os
  .route({
    method: 'GET',
    path: '/ips/{id}/customdata',
    tags: ['IPAddresses'],
    summary: 'Retrieve the custom metadata of an IP Reservation or IP Assignment',
    description:
      'Provides the custom metadata stored for this IP Reservation or IP Assignment in json format',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
