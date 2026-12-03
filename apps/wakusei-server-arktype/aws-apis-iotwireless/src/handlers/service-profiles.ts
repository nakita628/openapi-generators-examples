import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddGwMetadataSchema,
  CreateServiceProfileResponseSchema,
  DeleteServiceProfileResponseSchema,
  DrMaxBoxSchema,
  DrMinBoxSchema,
  GetServiceProfileResponseSchema,
  ListServiceProfilesResponseSchema,
  PrAllowedSchema,
  RaAllowedSchema,
  TagSchema,
} from '../components'

export const getServiceProfiles = os
  .route({
    method: 'GET',
    path: '/service-profiles',
    description: 'Lists the service profiles registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListServiceProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceProfiles = os
  .route({
    method: 'POST',
    path: '/service-profiles',
    description: 'Creates a new service profile.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the new resource.'),
      'LoRaWAN?': type({
        'AddGwMetadata?': type(AddGwMetadataSchema).and(
          type('unknown').describe('The AddGWMetaData value.'),
        ),
        'DrMin?': type(DrMinBoxSchema).and(type('unknown').describe('The DrMin value.')),
        'DrMax?': type(DrMaxBoxSchema).and(type('unknown').describe('The DrMax value.')),
        'PrAllowed?': type(PrAllowedSchema).and(
          type('unknown').describe(
            'The PRAllowed value that describes whether passive roaming is allowed.',
          ),
        ),
        'RaAllowed?': type(RaAllowedSchema).and(
          type('unknown').describe(
            'The RAAllowed value that describes whether roaming activation is allowed.',
          ),
        ),
      }).describe('LoRaWANServiceProfile object.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        ),
    }),
  )
  .output(CreateServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceProfilesId = os
  .route({
    method: 'GET',
    path: '/service-profiles/{Id}',
    description: 'Gets information about a service profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .output(GetServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServiceProfilesId = os
  .route({
    method: 'DELETE',
    path: '/service-profiles/{Id}',
    description: 'Deletes a service profile.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .output(DeleteServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
