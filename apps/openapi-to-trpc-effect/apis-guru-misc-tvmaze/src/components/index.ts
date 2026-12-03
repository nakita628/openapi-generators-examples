import { Schema } from 'effect'

export const BulkResponseSchema = Schema.Array(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The HTTP code that corresponds to this item',
      }),
    ),
    errors: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'A list of validation errors for this item (in case of error)',
      }),
    ),
    input: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The request data that belonged to this response (in case of error)',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A human-readable error message (in case of error)' }),
    ),
    result: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The resulting created/updated object (in case of success)',
      }),
    ),
  }),
).annotate({
  description: 'A list of responses to your bulk input, ordered the same as your input',
})

export type BulkResponseSchema = Schema.Schema.Type<typeof BulkResponseSchema>

export const EpisodeSchema = Schema.Struct({})

export type EpisodeSchema = Schema.Schema.Type<typeof EpisodeSchema>

export const EpisodeVoteSchema = Schema.Struct({
  episode_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vote: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'The vote number' }),
  ),
  voted_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
})

export type EpisodeVoteSchema = Schema.Schema.Type<typeof EpisodeVoteSchema>

export const MarkTypeSchema = Schema.Unknown.annotate({
  description: '0 for watched, 1 for acquired, 2 for skipped',
})

export type MarkTypeSchema = Schema.Schema.Type<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ episode: Schema.optionalKey(EpisodeSchema) })),
  episode_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  marked_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
    }),
  ),
  type: Schema.optionalKey(MarkTypeSchema),
})

export type MarkedEpisodeSchema = Schema.Schema.Type<typeof MarkedEpisodeSchema>

export const NetworkSchema = Schema.Struct({})

export type NetworkSchema = Schema.Schema.Type<typeof NetworkSchema>

export const NetworkFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ network: Schema.optionalKey(NetworkSchema) })),
  network_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type NetworkFollowSchema = Schema.Schema.Type<typeof NetworkFollowSchema>

export const PersonSchema = Schema.Struct({})

export type PersonSchema = Schema.Schema.Type<typeof PersonSchema>

export const PersonFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ person: Schema.optionalKey(PersonSchema) })),
  person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PersonFollowSchema = Schema.Schema.Type<typeof PersonFollowSchema>

export const ShowSchema = Schema.Struct({})

export type ShowSchema = Schema.Schema.Type<typeof ShowSchema>

export const ShowFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(ShowSchema) })),
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ShowFollowSchema = Schema.Schema.Type<typeof ShowFollowSchema>

export const ShowVoteSchema = Schema.Struct({
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vote: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'The vote number' }),
  ),
  voted_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
})

export type ShowVoteSchema = Schema.Schema.Type<typeof ShowVoteSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
})

export type TagSchema = Schema.Schema.Type<typeof TagSchema>

export const TagInstanceSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(ShowSchema) })),
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TagInstanceSchema = Schema.Schema.Type<typeof TagInstanceSchema>

export const WebchannelSchema = Schema.Struct({})

export type WebchannelSchema = Schema.Schema.Type<typeof WebchannelSchema>

export const WebchannelFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({ webchannel: Schema.optionalKey(WebchannelSchema) }),
  ),
  webchannel_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WebchannelFollowSchema = Schema.Schema.Type<typeof WebchannelFollowSchema>
