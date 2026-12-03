import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAllowListResponseSchema,
  DeleteAllowListResponseSchema,
  GetAllowListResponseSchema,
  ListAllowListsResponseSchema,
  S3WordsListSchema,
  StringMin1Max512PatternSSSchema,
  StringSchema,
  UpdateAllowListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const allowListsRouter = t.router({
  getAllowLists: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListAllowListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowLists: t.procedure
    .input(
      v.object({
        clientToken: v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
        criteria: v.pipe(
          v.partial(
            v.object({
              regex: v.intersect([
                StringMin1Max512PatternSSSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  ),
                ),
              ]),
              s3WordsList: v.intersect([
                S3WordsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location and name of the S3 object that lists specific text to ignore.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A custom description of the allow list. The description can contain as many as 512 characters.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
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
    .output(CreateAllowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllowListsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetAllowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAllowListsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        criteria: v.pipe(
          v.partial(
            v.object({
              regex: v.intersect([
                StringMin1Max512PatternSSSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  ),
                ),
              ]),
              s3WordsList: v.intersect([
                S3WordsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location and name of the S3 object that lists specific text to ignore.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A custom description of the allow list. The description can contain as many as 512 characters.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
        ),
      }),
    )
    .output(UpdateAllowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllowListsId: t.procedure
    .input(v.object({ id: v.string(), ignoreJobChecks: v.optional(v.string()) }))
    .output(DeleteAllowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
