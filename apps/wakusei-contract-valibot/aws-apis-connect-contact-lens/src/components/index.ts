import * as v from 'valibot'

export const TranscriptIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TranscriptIdSchema = v.InferOutput<typeof TranscriptIdSchema>

export const ParticipantIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ParticipantIdSchema = v.InferOutput<typeof ParticipantIdSchema>

export const ParticipantRoleSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ParticipantRoleSchema = v.InferOutput<typeof ParticipantRoleSchema>

export const TranscriptContentSchema = v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1))

export type TranscriptContentSchema = v.InferOutput<typeof TranscriptContentSchema>

export const OffsetMillisSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type OffsetMillisSchema = v.InferOutput<typeof OffsetMillisSchema>

export const SentimentValueSchema = v.picklist(['POSITIVE', 'NEUTRAL', 'NEGATIVE'])

export type SentimentValueSchema = v.InferOutput<typeof SentimentValueSchema>

export const CharacterOffsetSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type CharacterOffsetSchema = v.InferOutput<typeof CharacterOffsetSchema>

export const CharacterOffsetsSchema = v.pipe(
  v.object({
    BeginOffsetChar: v.intersect([
      CharacterOffsetSchema,
      v.pipe(v.any(), v.description('The beginning of the issue.')),
    ]),
    EndOffsetChar: v.intersect([
      CharacterOffsetSchema,
      v.pipe(v.any(), v.description('The end of the issue.')),
    ]),
  }),
  v.description('For characters that were detected as issues, where they occur in the transcript.'),
)

export type CharacterOffsetsSchema = v.InferOutput<typeof CharacterOffsetsSchema>

export const IssueDetectedSchema = v.pipe(
  v.object({
    CharacterOffsets: v.intersect([
      CharacterOffsetsSchema,
      v.pipe(v.any(), v.description('The offset for when the issue was detected in the segment.')),
    ]),
  }),
  v.description(
    'Potential issues that are detected based on an artificial intelligence analysis of each turn in the conversation.',
  ),
)

export type IssueDetectedSchema = v.InferOutput<typeof IssueDetectedSchema>

export const IssuesDetectedSchema = v.pipe(
  v.array(IssueDetectedSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type IssuesDetectedSchema = v.InferOutput<typeof IssuesDetectedSchema>

export const TranscriptSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TranscriptIdSchema,
      v.pipe(v.any(), v.description('The identifier of the transcript.')),
    ]),
    ParticipantId: v.intersect([
      ParticipantIdSchema,
      v.pipe(v.any(), v.description('The identifier of the participant.')),
    ]),
    ParticipantRole: v.intersect([
      ParticipantRoleSchema,
      v.pipe(
        v.any(),
        v.description('The role of participant. For example, is it a customer, agent, or system.'),
      ),
    ]),
    Content: v.intersect([
      TranscriptContentSchema,
      v.pipe(v.any(), v.description('The content of the transcript.')),
    ]),
    BeginOffsetMillis: v.intersect([
      OffsetMillisSchema,
      v.pipe(v.any(), v.description('The beginning offset in the contact for this transcript.')),
    ]),
    EndOffsetMillis: v.intersect([
      OffsetMillisSchema,
      v.pipe(v.any(), v.description('The end offset in the contact for this transcript.')),
    ]),
    Sentiment: v.intersect([
      SentimentValueSchema,
      v.pipe(v.any(), v.description('The sentiment of the detected for this piece of transcript.')),
    ]),
    IssuesDetected: v.optional(
      v.intersect([
        IssuesDetectedSchema,
        v.pipe(
          v.any(),
          v.description('List of positions where issues were detected on the transcript.'),
        ),
      ]),
    ),
  }),
  v.description('A list of messages in the session.'),
)

export type TranscriptSchema = v.InferOutput<typeof TranscriptSchema>

export const CategoryNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type CategoryNameSchema = v.InferOutput<typeof CategoryNameSchema>

export const MatchedCategoriesSchema = v.pipe(
  v.array(CategoryNameSchema),
  v.minLength(0),
  v.maxLength(150),
)

export type MatchedCategoriesSchema = v.InferOutput<typeof MatchedCategoriesSchema>

export const PointOfInterestSchema = v.pipe(
  v.object({
    BeginOffsetMillis: v.intersect([
      OffsetMillisSchema,
      v.pipe(
        v.any(),
        v.description('The beginning offset in milliseconds where the category rule was detected.'),
      ),
    ]),
    EndOffsetMillis: v.intersect([
      OffsetMillisSchema,
      v.pipe(
        v.any(),
        v.description('The ending offset in milliseconds where the category rule was detected.'),
      ),
    ]),
  }),
  v.description('The section of the contact audio where that category rule was detected.'),
)

export type PointOfInterestSchema = v.InferOutput<typeof PointOfInterestSchema>

export const PointsOfInterestSchema = v.pipe(
  v.array(PointOfInterestSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type PointsOfInterestSchema = v.InferOutput<typeof PointsOfInterestSchema>

export const CategoryDetailsSchema = v.pipe(
  v.object({
    PointsOfInterest: v.intersect([
      PointsOfInterestSchema,
      v.pipe(v.any(), v.description('The section of audio where the category rule was detected.')),
    ]),
  }),
  v.description('Provides information about the category rule that was matched.'),
)

export type CategoryDetailsSchema = v.InferOutput<typeof CategoryDetailsSchema>

export const MatchedDetailsSchema = v.record(v.string(), CategoryDetailsSchema)

export type MatchedDetailsSchema = v.InferOutput<typeof MatchedDetailsSchema>

export const CategoriesSchema = v.pipe(
  v.object({
    MatchedCategories: v.intersect([
      MatchedCategoriesSchema,
      v.pipe(
        v.any(),
        v.description('The category rules that have been matched in the analyzed segment.'),
      ),
    ]),
    MatchedDetails: v.intersect([
      MatchedDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The category rule that was matched and when it occurred in the transcript.'),
      ),
    ]),
  }),
  v.description(
    'Provides the category rules that are used to automatically categorize contacts based on uttered keywords and phrases.',
  ),
)

export type CategoriesSchema = v.InferOutput<typeof CategoriesSchema>

export const RealtimeContactAnalysisSegmentSchema = v.pipe(
  v.partial(
    v.object({
      Transcript: v.intersect([
        TranscriptSchema,
        v.pipe(v.any(), v.description('The analyzed transcript.')),
      ]),
      Categories: v.intersect([
        CategoriesSchema,
        v.pipe(v.any(), v.description('The matched category rules.')),
      ]),
    }),
  ),
  v.description('An analyzed segment for a real-time analysis session.'),
)

export type RealtimeContactAnalysisSegmentSchema = v.InferOutput<
  typeof RealtimeContactAnalysisSegmentSchema
>

export const RealtimeContactAnalysisSegmentsSchema = v.pipe(
  v.array(RealtimeContactAnalysisSegmentSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type RealtimeContactAnalysisSegmentsSchema = v.InferOutput<
  typeof RealtimeContactAnalysisSegmentsSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(131070),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListRealtimeContactAnalysisSegmentsResponseSchema = v.object({
  Segments: v.intersect([
    RealtimeContactAnalysisSegmentsSchema,
    v.pipe(v.any(), v.description('An analyzed transcript or category.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If there are additional results, this is the token for the next set of results. If response includes <code>nextToken</code> there are two possible scenarios:</p> <ul> <li> <p>There are more segments so another call is required to get them.</p> </li> <li> <p>There are no more segments at this time, but more may be available later (real-time analysis is in progress) so the client should call the operation again to get new segments.</p> </li> </ul> <p>If response does not include <code>nextToken</code>, the analysis is completed (successfully or failed) and there are no more segments to retrieve.</p>',
        ),
      ),
    ]),
  ),
})

export type ListRealtimeContactAnalysisSegmentsResponseSchema = v.InferOutput<
  typeof ListRealtimeContactAnalysisSegmentsResponseSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceExceptionSchema = v.InferOutput<typeof InternalServiceExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ContactIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ContactIdSchema = v.InferOutput<typeof ContactIdSchema>

export const InstanceIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListRealtimeContactAnalysisSegmentsRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the Amazon Connect instance.')),
  ]),
  ContactId: v.intersect([
    ContactIdSchema,
    v.pipe(v.any(), v.description('The identifier of the contact.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximimum number of results to return per page.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListRealtimeContactAnalysisSegmentsRequestSchema = v.InferOutput<
  typeof ListRealtimeContactAnalysisSegmentsRequestSchema
>
