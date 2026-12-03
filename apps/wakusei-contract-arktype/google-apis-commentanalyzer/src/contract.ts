import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnalyzeCommentResponseSchema,
  AttributeParametersSchema,
  AttributeScoresSchema,
  ContextSchema,
  SuggestCommentScoreResponseSchema,
  TextEntrySchema,
} from './components'

export const contract = {
  postV1alpha1CommentsAnalyze: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/comments:analyze',
      tags: ['comments'],
      description: 'Analyzes the provided text and returns scores for requested attributes.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'clientToken?': type('string').describe(
          'Opaque token that is echoed from the request to the response.',
        ),
        'comment?': TextEntrySchema,
        'communityId?': type('string').describe(
          "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
        ),
        'context?': ContextSchema,
        'doNotStore?': type('boolean').describe(
          'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
        ),
        'dropUnsupportedAttributes?': type('boolean').describe(
          'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
        ),
        'languages?': type('string[]').describe(
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
        ),
        'requestedAttributes?': type({ '[string]': AttributeParametersSchema }).describe(
          'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
        ),
        'sessionId?': type('string').describe(
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
        ),
        'spanAnnotations?': type('boolean').describe(
          'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
        ),
      }),
    )
    .output(AnalyzeCommentResponseSchema),
  postV1alpha1CommentsSuggestscore: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/comments:suggestscore',
      tags: ['comments'],
      description: 'Suggest comment scores as training data.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'attributeScores?': type({ '[string]': AttributeScoresSchema }).describe(
          'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
        ),
        'clientToken?': type('string').describe(
          'Opaque token that is echoed from the request to the response.',
        ),
        'comment?': TextEntrySchema,
        'communityId?': type('string').describe(
          'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
        ),
        'context?': ContextSchema,
        'languages?': type('string[]').describe(
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
        ),
        'sessionId?': type('string').describe(
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
        ),
      }),
    )
    .output(SuggestCommentScoreResponseSchema),
}
