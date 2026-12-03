import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      action: v.pipe(
        v.picklist(['ARCHIVE', 'NOOP']),
        v.description(
          'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          ),
        ),
      ),
      findingCriteria: v.pipe(
        v.partial(
          v.object({
            criterion: v.intersect([
              CriterionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
      position: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          ),
        ),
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
  .input(v.object({ id: v.string() }))
  .output(GetFindingsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFindingsfiltersId = os
  .route({
    method: 'DELETE',
    path: '/findingsfilters/{id}',
    description: 'Deletes a findings filter.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      action: v.optional(
        v.pipe(
          v.picklist(['ARCHIVE', 'NOOP']),
          v.description(
            'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
          ),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          ),
        ),
      ),
      findingCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              criterion: v.intersect([
                CriterionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          ),
        ),
      ),
      position: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateFindingsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
