import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { BusinessGroupSchema } from '../components'

const t = initTRPC.create()

export const businessGroupsRouter = t.router({
  getBusinessGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BusinessGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BusinessGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BusinessGroupSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
          })
          const M2 = Schema.Struct({
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsIdSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessGroupsIdSpacesSpaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Groups: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('tax'),
                Schema.Literal('wealth management'),
                Schema.Literal('legal'),
              ]).annotate({ jsonSchemaExamples: [['tax', 'legal']] }),
            ),
            Role: Schema.optionalKey(
              Schema.Literals(['collaborator', 'manager']).annotate({
                jsonSchemaExamples: ['collaborator'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          body: Schema.Struct({
            Logo: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            TemplateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
