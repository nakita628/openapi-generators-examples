import * as v from 'valibot'

export const BulkResponseSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The HTTP code that corresponds to this item'),
        ),
        errors: v.pipe(
          v.object({}),
          v.description('A list of validation errors for this item (in case of error)'),
        ),
        input: v.pipe(
          v.object({}),
          v.description('The request data that belonged to this response (in case of error)'),
        ),
        message: v.pipe(
          v.string(),
          v.description('A human-readable error message (in case of error)'),
        ),
        result: v.pipe(
          v.object({}),
          v.description('The resulting created/updated object (in case of success)'),
        ),
      }),
    ),
  ),
  v.description('A list of responses to your bulk input, ordered the same as your input'),
)

export type BulkResponseSchema = v.InferOutput<typeof BulkResponseSchema>

export const EpisodeSchema = v.object({})

export type EpisodeSchema = v.InferOutput<typeof EpisodeSchema>

export const EpisodeVoteSchema = v.partial(
  v.object({
    episode_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    vote: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description('The vote number'),
    ),
    voted_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Epoch timestamp for when the user voted for the episode'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EpisodeVoteSchema = v.InferOutput<typeof EpisodeVoteSchema>

export const MarkTypeSchema = v.pipe(
  v.any(),
  v.description('0 for watched, 1 for acquired, 2 for skipped'),
)

export type MarkTypeSchema = v.InferOutput<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ episode: EpisodeSchema })),
    episode_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    marked_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
    ),
    type: MarkTypeSchema,
  }),
)

export type MarkedEpisodeSchema = v.InferOutput<typeof MarkedEpisodeSchema>

export const NetworkSchema = v.object({})

export type NetworkSchema = v.InferOutput<typeof NetworkSchema>

export const NetworkFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ network: NetworkSchema })),
    network_id: v.pipe(v.number(), v.integer()),
  }),
)

export type NetworkFollowSchema = v.InferOutput<typeof NetworkFollowSchema>

export const PersonSchema = v.object({})

export type PersonSchema = v.InferOutput<typeof PersonSchema>

export const PersonFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ person: PersonSchema })),
    person_id: v.pipe(v.number(), v.integer()),
  }),
)

export type PersonFollowSchema = v.InferOutput<typeof PersonFollowSchema>

export const ShowSchema = v.object({})

export type ShowSchema = v.InferOutput<typeof ShowSchema>

export const ShowFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ show: ShowSchema })),
    show_id: v.pipe(v.number(), v.integer()),
  }),
)

export type ShowFollowSchema = v.InferOutput<typeof ShowFollowSchema>

export const ShowVoteSchema = v.partial(
  v.object({
    show_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    vote: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description('The vote number'),
    ),
    voted_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Epoch timestamp for when the user voted for the episode'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ShowVoteSchema = v.InferOutput<typeof ShowVoteSchema>

export const TagSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.string(),
  }),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagInstanceSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ show: ShowSchema })),
    show_id: v.pipe(v.number(), v.integer()),
  }),
)

export type TagInstanceSchema = v.InferOutput<typeof TagInstanceSchema>

export const WebchannelSchema = v.object({})

export type WebchannelSchema = v.InferOutput<typeof WebchannelSchema>

export const WebchannelFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ webchannel: WebchannelSchema })),
    webchannel_id: v.pipe(v.number(), v.integer()),
  }),
)

export type WebchannelFollowSchema = v.InferOutput<typeof WebchannelFollowSchema>
