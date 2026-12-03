import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getUserContentByDateJson: oc
    .route({ method: 'GET', path: '/user-content/by-date.json', summary: 'Comments by Date' })
    .input(type({ 'date?': type('string') }))
    .output(
      type({
        'copyright?': 'string',
        'debug?': type({ 'version?': 'number' }),
        'results?': type({
          'api_timestamp?': 'string',
          'comments?': type(
            type({
              'approveDate?': 'string',
              'assetID?': 'number.integer',
              'assetURL?': 'string',
              'commentBody?': 'string',
              'commentID?': 'number.integer',
              'commentSequence?': 'number.integer',
              'commentTitle?': 'string',
              'commentType?': 'string',
              'createDate?': 'string',
              'editorsSelection?': 'number.integer',
              'lft?': 'number.integer',
              'parentID?': 'unknown | null',
              'recommendationCount?': 'number.integer',
              'replies?': type(type({})).array(),
              'replyCount?': 'number.integer',
              'rgt?': 'number.integer',
              'status?': 'string',
              'statusID?': 'number.integer',
              'updateDate?': 'string',
              'userDisplayName?': 'string',
              'userID?': 'number.integer',
              'userLocation?': 'string',
              'userTitle?': 'string',
              'userURL?': 'number.integer',
            }),
          ).array(),
          'totalCommentsFound?': 'number.integer',
          'totalCommentsReturned?': 'number.integer',
        }),
        'status?': 'string',
      }),
    ),
  getUserContentRecentJson: oc
    .route({ method: 'GET', path: '/user-content/recent.json', summary: 'Recent User Comments' })
    .output(
      type({
        'copyright?': 'string',
        'debug?': type({ 'version?': 'number' }),
        'results?': type({
          'api_timestamp?': 'string',
          'comments?': type(
            type({
              'approveDate?': 'string',
              'asset?': type({
                'all-properties?': type(
                  type({
                    'description?': 'string',
                    'name?': 'string',
                    'properties?': type(type({})).array(),
                  }),
                ).array(),
                'assetID?': 'number.integer',
                'assetTitle?': 'string',
                'assetURL?': 'string',
                'createDate?': 'string',
                'labels?': type(type({})).array(),
                'properties?': type({
                  'automoderation-on?': type({
                    'groupID?': 'number.integer',
                    'taxonomyID?': 'number.integer',
                  }),
                  'comment-list-sort-editors?': type({
                    'groupID?': 'number.integer',
                    'taxonomyID?': 'number.integer',
                  }),
                  'reached-max-com-off?': type({
                    'groupID?': 'number.integer',
                    'taxonomyID?': 'number.integer',
                  }),
                }),
                'source?': 'string',
                'taxonomy?': 'string',
                'text?': type(type({})).array(),
                'updateDate?': 'string',
                'vendorID?': 'string',
              }),
              'assetID?': 'number.integer',
              'commentBody?': 'string',
              'commentID?': 'number.integer',
              'commentSequence?': 'number.integer',
              'commentTitle?': 'string',
              'commentType?': 'string',
              'createDate?': 'string',
              'display_name?': 'string',
              'editorsSelection?': 'number.integer',
              'location?': 'string',
              'parentID?': 'unknown | null',
              'recommendationCount?': 'number.integer',
              'replies?': type(type({})).array(),
              'status?': 'string',
              'statusID?': 'number.integer',
              'updateDate?': 'string',
              'userDisplayName?': 'string',
              'userID?': 'number.integer',
              'userLocation?': 'string',
              'userTitle?': 'string',
              'userURL?': 'string',
            }),
          ).array(),
          'totalCommentsReturned?': 'number.integer',
        }),
        'status?': 'string',
      }),
    ),
  getUserContentUrlJson: oc
    .route({ method: 'GET', path: '/user-content/url.json', summary: 'Comments by URL' })
    .input(type({ 'url?': type('string') }))
    .output(
      type({
        'copyright?': 'string',
        'debug?': type({ 'version?': 'number' }),
        'results?': type({
          'api_timestamp?': 'string',
          'callerID?': 'unknown | null',
          'comments?': type(
            type({
              'approveDate?': 'string',
              'commentBody?': 'string',
              'commentID?': 'number.integer',
              'commentSequence?': 'number.integer',
              'commentTitle?': 'string',
              'commentType?': 'string',
              'createDate?': 'string',
              'depth?': 'number.integer',
              'editorsSelection?': 'boolean',
              'parentID?': 'unknown | null',
              'parentUserDisplayName?': 'unknown | null',
              'permID?': 'string',
              'picURL?': 'string',
              'recommendations?': 'number.integer',
              'recommendedFlag?': 'unknown | null',
              'replies?': 'unknown[]',
              'replyCount?': 'number.integer',
              'reportAbuseFlag?': 'unknown | null',
              'sharing?': 'number.integer',
              'status?': 'string',
              'timespeople?': 'number.integer',
              'trusted?': 'number.integer',
              'updateDate?': 'string',
              'userDisplayName?': 'string',
              'userID?': 'number.integer',
              'userLocation?': 'string',
              'userTitle?': 'unknown | null',
              'userURL?': 'unknown | null',
            }),
          ).array(),
          'depthLimit?': 'number.integer',
          'filter?': 'string | null',
          'page?': 'number.integer',
          'replyLimit?': 'number.integer',
          'sort?': 'string',
          'totalCommentsFound?': 'number.integer',
          'totalCommentsReturned?': 'number.integer',
          'totalEditorsSelectionFound?': 'number.integer',
          'totalEditorsSelectionReturned?': 'number.integer',
          'totalParentCommentsFound?': 'number.integer',
          'totalParentCommentsReturned?': 'number.integer',
          'totalRecommendationsFound?': 'number.integer',
          'totalRecommendationsReturned?': 'number.integer',
          'totalReplyCommentsFound?': 'number.integer',
          'totalReplyCommentsReturned?': 'number.integer',
          'totalReporterReplyCommentsFound?': 'number.integer',
          'totalReporterReplyCommentsReturned?': 'number.integer',
        }),
        'status?': 'string',
      }),
    ),
  getUserContentUserJson: oc
    .route({ method: 'GET', path: '/user-content/user.json', summary: 'Comments by User' })
    .input(
      type({
        'userID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'debug?': type({ 'version?': 'number' }),
        'results?': type({
          'api_timestamp?': 'string',
          'comments?': type(
            type({
              'approveDate?': 'string',
              'asset?': type({
                'all-properties?': type(
                  type({
                    'description?': 'string',
                    'name?': 'string',
                    'properties?': type(type({})).array(),
                  }),
                ).array(),
                'assetID?': 'number.integer',
                'assetTitle?': 'string',
                'assetURL?': 'string',
                'createDate?': 'string',
                'labels?': type(
                  type({ 'labelID?': 'number.integer', 'labelName?': 'string' }),
                ).array(),
                'properties?': type({
                  'automoderation-off?': type({
                    'groupID?': 'number.integer',
                    'taxonomyID?': 'number.integer',
                  }),
                  'comment-list-sort-approvedate-desc?': type({
                    'groupID?': 'number.integer',
                    'taxonomyID?': 'number.integer',
                  }),
                  'reached-max-com-on?': type({
                    'groupID?': 'number.integer',
                    'taxonomyID?': 'number.integer',
                  }),
                }),
                'source?': 'string',
                'taxonomy?': 'string',
                'text?': type(type({})).array(),
                'updateDate?': 'string',
                'vendorID?': 'string',
              }),
              'commentBody?': 'string',
              'commentID?': 'number.integer',
              'commentSequence?': 'number.integer',
              'commentTitle?': 'string',
              'commentType?': 'string',
              'createDate?': 'string',
              'editorsSelection?': 'boolean',
              'labels?': type(type({})).array(),
              'parentID?': 'unknown | null',
              'permid?': 'number.integer',
              'picURL?': 'string',
              'recommendations?': 'number.integer',
              'replies?': type(type({})).array(),
              'replyCount?': 'number.integer',
              'status?': 'string',
              'updateDate?': 'string',
              'userDisplayName?': 'unknown | null',
              'userID?': 'number.integer',
              'userLocation?': 'unknown | null',
              'userSubmittedDisplayName?': 'string',
              'userSubmittedLocation?': 'string',
              'userSubmittedTitle?': 'unknown | null',
              'userSubmittedURL?': 'unknown | null',
              'userTitle?': 'unknown | null',
              'userURL?': 'unknown | null',
            }),
          ).array(),
          'totalCommentsFound?': 'number.integer',
          'totalCommentsReturned?': 'number.integer',
        }),
        'status?': 'string',
      }),
    ),
}
