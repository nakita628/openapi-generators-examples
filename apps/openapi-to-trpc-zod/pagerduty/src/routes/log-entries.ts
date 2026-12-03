import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcknowledgeLogEntrySchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  ExhaustEscalationPathLogEntrySchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  SnoozeLogEntrySchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
} from '../components'

const t = initTRPC.create()

export const logEntriesRouter = t.router({
  getLogEntries: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        is_overview: z.boolean().default(false).exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          log_entries: z.array(
            z.xor([
              AcknowledgeLogEntrySchema,
              AnnotateLogEntrySchema,
              AssignLogEntrySchema,
              DelegateLogEntrySchema,
              EscalateLogEntrySchema,
              ExhaustEscalationPathLogEntrySchema,
              NotifyLogEntrySchema,
              ReachAckLimitLogEntrySchema,
              ReachTriggerLimitLogEntrySchema,
              RepeatEscalationPathLogEntrySchema,
              ResolveLogEntrySchema,
              SnoozeLogEntrySchema,
              TriggerLogEntrySchema,
              UnacknowledgeLogEntrySchema,
              UrgencyChangeLogEntrySchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogEntriesId: t.procedure
    .input(
      z.object({
        time_zone: z.string().exactOptional(),
        id: z.string(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
      }),
    )
    .output(
      z.object({
        log_entry: z.xor([
          AcknowledgeLogEntrySchema,
          AnnotateLogEntrySchema,
          AssignLogEntrySchema,
          DelegateLogEntrySchema,
          EscalateLogEntrySchema,
          ExhaustEscalationPathLogEntrySchema,
          NotifyLogEntrySchema,
          ReachAckLimitLogEntrySchema,
          ReachTriggerLimitLogEntrySchema,
          RepeatEscalationPathLogEntrySchema,
          ResolveLogEntrySchema,
          SnoozeLogEntrySchema,
          TriggerLogEntrySchema,
          UnacknowledgeLogEntrySchema,
          UrgencyChangeLogEntrySchema,
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogEntriesIdChannel: t.procedure
    .input(
      z.object({
        id: z.string(),
        channel: z
          .object({
            details: z.string().meta({ description: 'New channel details' }),
            type: z
              .enum(['web_trigger', 'mobile'])
              .meta({
                description: 'Channel type. Cannot be changed and must match the present value.',
              }),
          })
          .meta({ description: 'The parameters to update.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
