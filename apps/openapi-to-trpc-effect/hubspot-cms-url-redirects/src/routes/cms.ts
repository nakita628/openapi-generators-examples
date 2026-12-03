import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponseWithTotalUrlMappingForwardPagingSchema,
  UrlMappingCreateRequestBodySchema,
  UrlMappingSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsUrlRedirects202609: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalUrlMappingForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsUrlRedirects202609: t.procedure
    .input(Schema.toStandardSchemaV1(UrlMappingCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UrlMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsUrlRedirects202609UrlMappings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCmsUrlRedirects202609UrlMappings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCmsUrlRedirects202609UrlMappingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsUrlRedirects202609UrlMappingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsUrlRedirects202609UrlRedirectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ urlRedirectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsUrlRedirects202609UrlRedirectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ urlRedirectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsUrlRedirects202609UrlRedirectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          urlRedirectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          created: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time when the URL mapping was initially created.',
            jsonSchemaExamples: [null],
          }),
          destination: Schema.String.annotate({
            description:
              'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
            jsonSchemaExamples: [null],
          }),
          id: Schema.String.annotate({
            description: 'The unique ID of this URL redirect.',
            jsonSchemaExamples: [null],
          }),
          isMatchFullUrl: Schema.Boolean.annotate({
            description:
              'Whether the `routePrefix` should match on the entire URL, including the domain.',
            jsonSchemaExamples: [null],
          }),
          isMatchQueryString: Schema.Boolean.annotate({
            description:
              'Whether the `routePrefix` should match on the entire URL path, including the query string.',
            jsonSchemaExamples: [null],
          }),
          isOnlyAfterNotFound: Schema.Boolean.annotate({
            description:
              "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
            jsonSchemaExamples: [null],
          }),
          isPattern: Schema.Boolean.annotate({
            description: 'Whether the `routePrefix` should match based on pattern.',
            jsonSchemaExamples: [null],
          }),
          isProtocolAgnostic: Schema.Boolean.annotate({
            description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
            jsonSchemaExamples: [null],
          }),
          isTrailingSlashOptional: Schema.Boolean.annotate({
            description: 'Whether a trailing slash will be ignored.',
            jsonSchemaExamples: [null],
          }),
          precedence: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
            jsonSchemaExamples: [null],
          }),
          redirectStyle: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
            jsonSchemaExamples: [null],
          }),
          routePrefix: Schema.String.annotate({
            description: 'The target incoming URL, path, or pattern to match for redirection.',
            jsonSchemaExamples: [null],
          }),
          updated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time when the URL mapping was last modified.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
