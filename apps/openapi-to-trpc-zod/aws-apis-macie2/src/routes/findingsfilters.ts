import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateFindingsFilterResponseSchema,
  CriterionSchema,
  DeleteFindingsFilterResponseSchema,
  GetFindingsFilterResponseSchema,
  ListFindingsFiltersResponseSchema,
  StringSchema,
  UpdateFindingsFilterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const findingsfiltersRouter = t.router({
  getFindingsfilters: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListFindingsFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFindingsfilters: t.procedure
    .input(
      z.object({
        action: z
          .enum(['ARCHIVE', 'NOOP'])
          .meta({
            description:
              'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          })
          .exactOptional(),
        findingCriteria: z
          .object({
            criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
          }),
        name: z
          .string()
          .meta({
            description:
              "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          }),
        position: z
          .int()
          .meta({
            description:
              'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateFindingsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingsfiltersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetFindingsFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFindingsfiltersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteFindingsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFindingsfiltersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        action: z
          .enum(['ARCHIVE', 'NOOP'])
          .meta({
            description:
              'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          })
          .exactOptional(),
        findingCriteria: z
          .object({
            criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          })
          .exactOptional(),
        position: z
          .int()
          .meta({
            description:
              'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFindingsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
