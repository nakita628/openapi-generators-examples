import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommitteeSchema,
  CommitteeVotesSchema,
  DrepDelegatorsSchema,
  DrepMetadataSchema,
  DrepSchema,
  DrepUpdatesSchema,
  DrepVotesSchema,
  DrepsSchema,
  ProposalMetadataSchema,
  ProposalMetadataV2Schema,
  ProposalParametersSchema,
  ProposalSchema,
  ProposalVotesSchema,
  ProposalWithdrawalsSchema,
  ProposalsSchema,
} from '../components'

const t = initTRPC.create()

export const governanceRouter = t.router({
  getGovernanceCommittee: t.procedure.output(CommitteeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGovernanceCommitteeVotes: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(CommitteeVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceCommitteeCcIdVotes: t.procedure
    .input(
      z.object({
        cc_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(CommitteeVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDreps: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        order_by: z.literal('amount').exactOptional(),
        retired: z.boolean().exactOptional(),
        expired: z.boolean().exactOptional(),
      }),
    )
    .output(DrepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepId: t.procedure
    .input(z.object({ drep_id: z.string() }))
    .output(DrepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdDelegators: t.procedure
    .input(
      z.object({
        drep_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(DrepDelegatorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdMetadata: t.procedure
    .input(z.object({ drep_id: z.string() }))
    .output(DrepMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdUpdates: t.procedure
    .input(
      z.object({
        drep_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(DrepUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdVotes: t.procedure
    .input(
      z.object({
        drep_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(DrepVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposals: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndex: t.procedure
    .input(z.object({ tx_hash: z.string(), cert_index: z.int() }))
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexParameters: t.procedure
    .input(z.object({ tx_hash: z.string(), cert_index: z.int() }))
    .output(ProposalParametersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexWithdrawals: t.procedure
    .input(
      z.object({
        tx_hash: z.string(),
        cert_index: z.int(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexVotes: t.procedure
    .input(
      z.object({
        tx_hash: z.string(),
        cert_index: z.int(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexMetadata: t.procedure
    .input(z.object({ tx_hash: z.string(), cert_index: z.int() }))
    .output(ProposalMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionId: t.procedure
    .input(z.object({ gov_action_id: z.string() }))
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdParameters: t.procedure
    .input(z.object({ gov_action_id: z.string() }))
    .output(ProposalParametersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdWithdrawals: t.procedure
    .input(
      z.object({
        gov_action_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdVotes: t.procedure
    .input(
      z.object({
        gov_action_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdMetadata: t.procedure
    .input(z.object({ gov_action_id: z.string() }))
    .output(ProposalMetadataV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
