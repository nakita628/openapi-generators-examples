import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const outpostsRouter = t.router({
  getOutposts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\d+)##(\S+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The pagination token.' }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'The maximum page size.' }),
          ),
          LifeCycleStatusFilter: Schema.optionalKey(
            Schema.Array(LifeCycleStatusSchema).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          ),
          AvailabilityZoneFilter: Schema.optionalKey(
            Schema.Array(AvailabilityZoneSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(5),
            ),
          ),
          AvailabilityZoneIdFilter: Schema.optionalKey(
            Schema.Array(AvailabilityZoneIdSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(5),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOutpostsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutposts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.isPattern(/^[\S ]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the Outpost.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S ]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'The description of the Outpost.' }),
          ),
          SiteId: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The ID of the site.' }),
          AvailabilityZone: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'The Availability Zone.' }),
          ),
          AvailabilityZoneId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The ID of the Availability Zone.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'The tags to apply to the Outpost.',
            }),
          ),
          SupportedHardwareType: Schema.optionalKey(
            Schema.Literals(['RACK', 'SERVER']).annotate({
              description: ' The type of hardware for this Outpost. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOutpostOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostId: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOutpostOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsOutpostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostId: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOutpostOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsOutpostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostId: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S ]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the Outpost.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S ]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'The description of the Outpost.' }),
          ),
          SupportedHardwareType: Schema.optionalKey(
            Schema.Literals(['RACK', 'SERVER']).annotate({
              description: ' The type of hardware for this Outpost. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOutpostOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdInstanceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostId: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\d+)##(\S+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The pagination token.' }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'The maximum page size.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOutpostInstanceTypesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostId: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ),
          HostIdFilter: Schema.optionalKey(Schema.Array(HostIdSchema)),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'The maximum page size.' }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\d+)##(\S+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The pagination token.' }),
          ),
          StatusFilter: Schema.optionalKey(
            Schema.Array(AssetStateSchema).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssetsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
