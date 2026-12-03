import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphBitlockerRecoveryKeyCollectionResponseSchema,
  MicrosoftGraphBitlockerRecoveryKeySchema,
  MicrosoftGraphBitlockerSchema,
  MicrosoftGraphInformationProtectionSchema,
  MicrosoftGraphThreatAssessmentRequestCollectionResponseSchema,
  MicrosoftGraphThreatAssessmentRequestSchema,
  MicrosoftGraphThreatAssessmentResultCollectionResponseSchema,
  MicrosoftGraphThreatAssessmentResultSchema,
} from '../components'

const t = initTRPC.create()

export const informationProtectionRouter = t.router({
  getInformationProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['bitlocker', 'threatAssessmentRequests'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'bitlocker', 'threatAssessmentRequests'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphInformationProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtection: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphInformationProtectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphInformationProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlocker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'recoveryKeys'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'recoveryKeys'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBitlockerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'deviceId',
                'deviceId desc',
                'key',
                'key desc',
                'volumeType',
                'volumeType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBitlockerRecoveryKeyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bitlockerRecoveryKey-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBitlockerRecoveryKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'category',
                'category desc',
                'contentType',
                'contentType desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'expectedAssessment',
                'expectedAssessment desc',
                'requestSource',
                'requestSource desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'category',
                'contentType',
                'createdBy',
                'createdDateTime',
                'expectedAssessment',
                'requestSource',
                'status',
                'results',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'results'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentRequestCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'threatAssessmentRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'category',
                'contentType',
                'createdBy',
                'createdDateTime',
                'expectedAssessment',
                'requestSource',
                'status',
                'results',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'results'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'threatAssessmentRequest-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'threatAssessmentRequest-id': Schema.String,
          body: MicrosoftGraphThreatAssessmentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'threatAssessmentRequest-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'message',
                'message desc',
                'resultType',
                'resultType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdDateTime', 'message', 'resultType'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentResultCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'threatAssessmentRequest-id': Schema.String,
          body: MicrosoftGraphThreatAssessmentResultSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'threatAssessmentRequest-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'threatAssessmentRequest-id': Schema.String,
            'threatAssessmentResult-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'createdDateTime', 'message', 'resultType']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentResultSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'threatAssessmentRequest-id': Schema.String,
            'threatAssessmentResult-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'threatAssessmentRequest-id': Schema.String,
            'threatAssessmentResult-id': Schema.String,
            body: MicrosoftGraphThreatAssessmentResultSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphThreatAssessmentResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
