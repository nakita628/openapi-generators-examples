import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['bitlocker', 'threatAssessmentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'bitlocker', 'threatAssessmentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $select: z
          .array(z.enum(['id', 'recoveryKeys']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'recoveryKeys']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBitlockerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeys: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBitlockerRecoveryKeyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId: t.procedure
    .input(
      z.object({
        'bitlockerRecoveryKey-id': z.string(),
        $select: z
          .array(z.enum(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBitlockerRecoveryKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequests: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'results']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'results']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(z.object({ 'threatAssessmentRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        body: MicrosoftGraphThreatAssessmentRequestSchema,
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'message',
              'message desc',
              'resultType',
              'resultType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'createdDateTime', 'message', 'resultType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentResultCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        body: MicrosoftGraphThreatAssessmentResultSchema,
      }),
    )
    .output(MicrosoftGraphThreatAssessmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount: t.procedure
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        z.object({
          'threatAssessmentRequest-id': z.string(),
          'threatAssessmentResult-id': z.string(),
          $select: z
            .array(z.enum(['id', 'createdDateTime', 'message', 'resultType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphThreatAssessmentResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        z.object({
          'threatAssessmentRequest-id': z.string(),
          'threatAssessmentResult-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        z.object({
          'threatAssessmentRequest-id': z.string(),
          'threatAssessmentResult-id': z.string(),
          body: MicrosoftGraphThreatAssessmentResultSchema,
        }),
      )
      .output(MicrosoftGraphThreatAssessmentResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
