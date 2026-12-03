import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CampaignIdSchema,
  LinkDeleteResponseSchema,
  LinkResponseSchema,
  LinkSingleSchema,
  LinksResponseSchema,
  MetadataSchema,
  RedirectLinkSchema,
} from '../components'

const t = initTRPC.create()

export const linksRouter = t.router({
  getLinksLinkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinksLinkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link_id: Schema.String,
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the URL.' }),
          ),
          redirect_link: RedirectLinkSchema,
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          campaign_id: Schema.optionalKey(CampaignIdSchema),
          domain_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(dom)_[a-zA-Z0-9]+$/)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinks: t.procedure
    .input(Schema.toStandardSchemaV1(LinkSingleSchema))
    .output(Schema.toStandardSchemaV1(LinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
