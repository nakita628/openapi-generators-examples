import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateFindingsFilterResponseSchema,
  CriterionSchema,
  DeleteFindingsFilterResponseSchema,
  GetFindingsFilterResponseSchema,
  ListFindingsFiltersResponseSchema,
  StringSchema,
  UpdateFindingsFilterResponseSchema,
} from '../components'

export const getFindingsfilters = os
  .route({
    method: 'GET',
    path: '/findingsfilters',
    description: 'Retrieves a subset of information about all the findings filters for an account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListFindingsFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFindingsfilters = os
  .route({
    method: 'POST',
    path: '/findingsfilters',
    description: 'Creates and defines the criteria and other settings for a findings filter.',
    successDescription: 'Success',
  })
  .input(
    type({
      action: type("'ARCHIVE' | 'NOOP'").describe(
        'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      ),
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'description?': type('string').describe(
        "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      findingCriteria: type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      name: type('string').describe(
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'position?': type('number.integer').describe(
        'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    }),
  )
  .output(CreateFindingsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFindingsfiltersId = os
  .route({
    method: 'GET',
    path: '/findingsfilters/{id}',
    description: 'Retrieves the criteria and other settings for a findings filter.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(GetFindingsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFindingsfiltersId = os
  .route({
    method: 'DELETE',
    path: '/findingsfilters/{id}',
    description: 'Deletes a findings filter.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(DeleteFindingsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFindingsfiltersId = os
  .route({
    method: 'PATCH',
    path: '/findingsfilters/{id}',
    description: 'Updates the criteria and other settings for a findings filter.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'action?': type("'ARCHIVE' | 'NOOP'").describe(
        'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      ),
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'description?': type('string').describe(
        "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'findingCriteria?': type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      'name?': type('string').describe(
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'position?': type('number.integer').describe(
        'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      ),
    }),
  )
  .output(UpdateFindingsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
