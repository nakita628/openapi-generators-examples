import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssetStateSchema,
  AvailabilityZoneIdSchema,
  AvailabilityZoneSchema,
  CreateOutpostOutputSchema,
  DeleteOutpostOutputSchema,
  GetOutpostInstanceTypesOutputSchema,
  GetOutpostOutputSchema,
  HostIdSchema,
  LifeCycleStatusSchema,
  ListAssetsOutputSchema,
  ListOutpostsOutputSchema,
  TagValueSchema,
  UpdateOutpostOutputSchema,
} from '../components'

export const getOutposts = os
  .route({
    method: 'GET',
    path: '/outposts',
    description:
      '<p>Lists the Outposts for your Amazon Web Services account.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string')
        .and(/^(\d+)##(\S+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The pagination token.'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum page size.'),
      'LifeCycleStatusFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LifeCycleStatusSchema).array()).and(type('1 <= unknown[] <= 5')),
      ),
      'AvailabilityZoneFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AvailabilityZoneSchema).array()).and(type('1 <= unknown[] <= 5')),
      ),
      'AvailabilityZoneIdFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AvailabilityZoneIdSchema).array()).and(type('1 <= unknown[] <= 5')),
      ),
    }),
  )
  .output(ListOutpostsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutposts = os
  .route({
    method: 'POST',
    path: '/outposts',
    description:
      '<p>Creates an Outpost.</p> <p>You can specify either an Availability one or an AZ ID.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[\S ]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the Outpost.'),
      'Description?': type('string')
        .and(/^[\S ]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the Outpost.'),
      SiteId: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID of the site.'),
      'AvailabilityZone?': type('string')
        .and(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Availability Zone.'),
      'AvailabilityZoneId?': type('string')
        .and(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID of the Availability Zone.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe('The tags to apply to the Outpost.'),
      'SupportedHardwareType?': type("'RACK' | 'SERVER'").describe(
        ' The type of hardware for this Outpost. ',
      ),
    }),
  )
  .output(CreateOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsOutpostId = os
  .route({
    method: 'GET',
    path: '/outposts/{OutpostId}',
    description: 'Gets information about the specified Outpost.',
    successDescription: 'Success',
  })
  .input(
    type({
      OutpostId: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
    }),
  )
  .output(GetOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutpostsOutpostId = os
  .route({
    method: 'DELETE',
    path: '/outposts/{OutpostId}',
    description: 'Deletes the specified Outpost.',
    successDescription: 'Success',
  })
  .input(
    type({
      OutpostId: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
    }),
  )
  .output(DeleteOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsOutpostId = os
  .route({
    method: 'PATCH',
    path: '/outposts/{OutpostId}',
    description: ' Updates an Outpost. ',
    successDescription: 'Success',
  })
  .input(
    type({
      OutpostId: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      'Name?': type('string')
        .and(/^[\S ]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the Outpost.'),
      'Description?': type('string')
        .and(/^[\S ]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the Outpost.'),
      'SupportedHardwareType?': type("'RACK' | 'SERVER'").describe(
        ' The type of hardware for this Outpost. ',
      ),
    }),
  )
  .output(UpdateOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsOutpostIdInstanceTypes = os
  .route({
    method: 'GET',
    path: '/outposts/{OutpostId}/instanceTypes',
    description: 'Gets the instance types for the specified Outpost.',
    successDescription: 'Success',
  })
  .input(
    type({
      OutpostId: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      'NextToken?': type('string')
        .and(/^(\d+)##(\S+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The pagination token.'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum page size.'),
    }),
  )
  .output(GetOutpostInstanceTypesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsOutpostIdAssets = os
  .route({
    method: 'GET',
    path: '/outposts/{OutpostId}/assets',
    description:
      '<p>Lists the hardware assets for the specified Outpost.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      OutpostId: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      'HostIdFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(HostIdSchema).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum page size.'),
      'NextToken?': type('string')
        .and(/^(\d+)##(\S+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The pagination token.'),
      'StatusFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AssetStateSchema).array()).and(type('1 <= unknown[] <= 2')),
      ),
    }),
  )
  .output(ListAssetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
