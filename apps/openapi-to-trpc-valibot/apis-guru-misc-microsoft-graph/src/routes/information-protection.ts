import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['bitlocker', 'threatAssessmentRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'bitlocker', 'threatAssessmentRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphInformationProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtection: t.procedure
    .input(MicrosoftGraphInformationProtectionSchema)
    .output(MicrosoftGraphInformationProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlocker: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'recoveryKeys'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'recoveryKeys'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphBitlockerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeys: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphBitlockerRecoveryKeyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId: t.procedure
    .input(
      v.object({
        'bitlockerRecoveryKey-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBitlockerRecoveryKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequests: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'results'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphThreatAssessmentRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequests: t.procedure
    .input(MicrosoftGraphThreatAssessmentRequestSchema)
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      v.object({
        'threatAssessmentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'results'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(v.object({ 'threatAssessmentRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      v.object({
        'threatAssessmentRequest-id': v.string(),
        body: MicrosoftGraphThreatAssessmentRequestSchema,
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      v.object({
        'threatAssessmentRequest-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'message',
                'message desc',
                'resultType',
                'resultType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'message', 'resultType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentResultCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      v.object({
        'threatAssessmentRequest-id': v.string(),
        body: MicrosoftGraphThreatAssessmentResultSchema,
      }),
    )
    .output(MicrosoftGraphThreatAssessmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount: t.procedure
    .input(
      v.object({
        'threatAssessmentRequest-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        v.object({
          'threatAssessmentRequest-id': v.string(),
          'threatAssessmentResult-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'createdDateTime', 'message', 'resultType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphThreatAssessmentResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        v.object({
          'threatAssessmentRequest-id': v.string(),
          'threatAssessmentResult-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        v.object({
          'threatAssessmentRequest-id': v.string(),
          'threatAssessmentResult-id': v.string(),
          body: MicrosoftGraphThreatAssessmentResultSchema,
        }),
      )
      .output(MicrosoftGraphThreatAssessmentResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
