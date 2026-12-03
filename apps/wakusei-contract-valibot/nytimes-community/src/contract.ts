import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getUserContentByDateJson: oc
    .route({ method: 'GET', path: '/user-content/by-date.json', summary: 'Comments by Date' })
    .input(v.object({ date: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          debug: v.partial(v.object({ version: v.number() })),
          results: v.partial(
            v.object({
              api_timestamp: v.string(),
              comments: v.array(
                v.partial(
                  v.object({
                    approveDate: v.string(),
                    assetID: v.pipe(v.number(), v.integer()),
                    assetURL: v.string(),
                    commentBody: v.string(),
                    commentID: v.pipe(v.number(), v.integer()),
                    commentSequence: v.pipe(v.number(), v.integer()),
                    commentTitle: v.string(),
                    commentType: v.string(),
                    createDate: v.string(),
                    editorsSelection: v.pipe(v.number(), v.integer()),
                    lft: v.pipe(v.number(), v.integer()),
                    parentID: v.nullable(v.any()),
                    recommendationCount: v.pipe(v.number(), v.integer()),
                    replies: v.array(v.partial(v.object({}))),
                    replyCount: v.pipe(v.number(), v.integer()),
                    rgt: v.pipe(v.number(), v.integer()),
                    status: v.string(),
                    statusID: v.pipe(v.number(), v.integer()),
                    updateDate: v.string(),
                    userDisplayName: v.string(),
                    userID: v.pipe(v.number(), v.integer()),
                    userLocation: v.string(),
                    userTitle: v.string(),
                    userURL: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
              totalCommentsFound: v.pipe(v.number(), v.integer()),
              totalCommentsReturned: v.pipe(v.number(), v.integer()),
            }),
          ),
          status: v.string(),
        }),
      ),
    ),
  getUserContentRecentJson: oc
    .route({ method: 'GET', path: '/user-content/recent.json', summary: 'Recent User Comments' })
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          debug: v.partial(v.object({ version: v.number() })),
          results: v.partial(
            v.object({
              api_timestamp: v.string(),
              comments: v.array(
                v.partial(
                  v.object({
                    approveDate: v.string(),
                    asset: v.partial(
                      v.object({
                        'all-properties': v.array(
                          v.partial(
                            v.object({
                              description: v.string(),
                              name: v.string(),
                              properties: v.array(v.object({})),
                            }),
                          ),
                        ),
                        assetID: v.pipe(v.number(), v.integer()),
                        assetTitle: v.string(),
                        assetURL: v.string(),
                        createDate: v.string(),
                        labels: v.array(v.object({})),
                        properties: v.partial(
                          v.object({
                            'automoderation-on': v.partial(
                              v.object({
                                groupID: v.pipe(v.number(), v.integer()),
                                taxonomyID: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            'comment-list-sort-editors': v.partial(
                              v.object({
                                groupID: v.pipe(v.number(), v.integer()),
                                taxonomyID: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            'reached-max-com-off': v.partial(
                              v.object({
                                groupID: v.pipe(v.number(), v.integer()),
                                taxonomyID: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          }),
                        ),
                        source: v.string(),
                        taxonomy: v.string(),
                        text: v.array(v.object({})),
                        updateDate: v.string(),
                        vendorID: v.string(),
                      }),
                    ),
                    assetID: v.pipe(v.number(), v.integer()),
                    commentBody: v.string(),
                    commentID: v.pipe(v.number(), v.integer()),
                    commentSequence: v.pipe(v.number(), v.integer()),
                    commentTitle: v.string(),
                    commentType: v.string(),
                    createDate: v.string(),
                    display_name: v.string(),
                    editorsSelection: v.pipe(v.number(), v.integer()),
                    location: v.string(),
                    parentID: v.nullable(v.any()),
                    recommendationCount: v.pipe(v.number(), v.integer()),
                    replies: v.array(v.object({})),
                    status: v.string(),
                    statusID: v.pipe(v.number(), v.integer()),
                    updateDate: v.string(),
                    userDisplayName: v.string(),
                    userID: v.pipe(v.number(), v.integer()),
                    userLocation: v.string(),
                    userTitle: v.string(),
                    userURL: v.string(),
                  }),
                ),
              ),
              totalCommentsReturned: v.pipe(v.number(), v.integer()),
            }),
          ),
          status: v.string(),
        }),
      ),
    ),
  getUserContentUrlJson: oc
    .route({ method: 'GET', path: '/user-content/url.json', summary: 'Comments by URL' })
    .input(v.object({ url: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          debug: v.partial(v.object({ version: v.number() })),
          results: v.partial(
            v.object({
              api_timestamp: v.string(),
              callerID: v.nullable(v.any()),
              comments: v.array(
                v.partial(
                  v.object({
                    approveDate: v.string(),
                    commentBody: v.string(),
                    commentID: v.pipe(v.number(), v.integer()),
                    commentSequence: v.pipe(v.number(), v.integer()),
                    commentTitle: v.string(),
                    commentType: v.string(),
                    createDate: v.string(),
                    depth: v.pipe(v.number(), v.integer()),
                    editorsSelection: v.boolean(),
                    parentID: v.nullable(v.any()),
                    parentUserDisplayName: v.nullable(v.any()),
                    permID: v.string(),
                    picURL: v.string(),
                    recommendations: v.pipe(v.number(), v.integer()),
                    recommendedFlag: v.nullable(v.any()),
                    replies: v.array(v.any()),
                    replyCount: v.pipe(v.number(), v.integer()),
                    reportAbuseFlag: v.nullable(v.any()),
                    sharing: v.pipe(v.number(), v.integer()),
                    status: v.string(),
                    timespeople: v.pipe(v.number(), v.integer()),
                    trusted: v.pipe(v.number(), v.integer()),
                    updateDate: v.string(),
                    userDisplayName: v.string(),
                    userID: v.pipe(v.number(), v.integer()),
                    userLocation: v.string(),
                    userTitle: v.nullable(v.any()),
                    userURL: v.nullable(v.any()),
                  }),
                ),
              ),
              depthLimit: v.pipe(v.number(), v.integer()),
              filter: v.nullable(v.string()),
              page: v.pipe(v.number(), v.integer()),
              replyLimit: v.pipe(v.number(), v.integer()),
              sort: v.string(),
              totalCommentsFound: v.pipe(v.number(), v.integer()),
              totalCommentsReturned: v.pipe(v.number(), v.integer()),
              totalEditorsSelectionFound: v.pipe(v.number(), v.integer()),
              totalEditorsSelectionReturned: v.pipe(v.number(), v.integer()),
              totalParentCommentsFound: v.pipe(v.number(), v.integer()),
              totalParentCommentsReturned: v.pipe(v.number(), v.integer()),
              totalRecommendationsFound: v.pipe(v.number(), v.integer()),
              totalRecommendationsReturned: v.pipe(v.number(), v.integer()),
              totalReplyCommentsFound: v.pipe(v.number(), v.integer()),
              totalReplyCommentsReturned: v.pipe(v.number(), v.integer()),
              totalReporterReplyCommentsFound: v.pipe(v.number(), v.integer()),
              totalReporterReplyCommentsReturned: v.pipe(v.number(), v.integer()),
            }),
          ),
          status: v.string(),
        }),
      ),
    ),
  getUserContentUserJson: oc
    .route({ method: 'GET', path: '/user-content/user.json', summary: 'Comments by User' })
    .input(
      v.object({
        userID: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          debug: v.partial(v.object({ version: v.number() })),
          results: v.partial(
            v.object({
              api_timestamp: v.string(),
              comments: v.array(
                v.partial(
                  v.object({
                    approveDate: v.string(),
                    asset: v.partial(
                      v.object({
                        'all-properties': v.array(
                          v.partial(
                            v.object({
                              description: v.string(),
                              name: v.string(),
                              properties: v.array(v.object({})),
                            }),
                          ),
                        ),
                        assetID: v.pipe(v.number(), v.integer()),
                        assetTitle: v.string(),
                        assetURL: v.string(),
                        createDate: v.string(),
                        labels: v.array(
                          v.partial(
                            v.object({
                              labelID: v.pipe(v.number(), v.integer()),
                              labelName: v.string(),
                            }),
                          ),
                        ),
                        properties: v.partial(
                          v.object({
                            'automoderation-off': v.partial(
                              v.object({
                                groupID: v.pipe(v.number(), v.integer()),
                                taxonomyID: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            'comment-list-sort-approvedate-desc': v.partial(
                              v.object({
                                groupID: v.pipe(v.number(), v.integer()),
                                taxonomyID: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            'reached-max-com-on': v.partial(
                              v.object({
                                groupID: v.pipe(v.number(), v.integer()),
                                taxonomyID: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          }),
                        ),
                        source: v.string(),
                        taxonomy: v.string(),
                        text: v.array(v.object({})),
                        updateDate: v.string(),
                        vendorID: v.string(),
                      }),
                    ),
                    commentBody: v.string(),
                    commentID: v.pipe(v.number(), v.integer()),
                    commentSequence: v.pipe(v.number(), v.integer()),
                    commentTitle: v.string(),
                    commentType: v.string(),
                    createDate: v.string(),
                    editorsSelection: v.boolean(),
                    labels: v.array(v.object({})),
                    parentID: v.nullable(v.any()),
                    permid: v.pipe(v.number(), v.integer()),
                    picURL: v.string(),
                    recommendations: v.pipe(v.number(), v.integer()),
                    replies: v.array(v.object({})),
                    replyCount: v.pipe(v.number(), v.integer()),
                    status: v.string(),
                    updateDate: v.string(),
                    userDisplayName: v.nullable(v.any()),
                    userID: v.pipe(v.number(), v.integer()),
                    userLocation: v.nullable(v.any()),
                    userSubmittedDisplayName: v.string(),
                    userSubmittedLocation: v.string(),
                    userSubmittedTitle: v.nullable(v.any()),
                    userSubmittedURL: v.nullable(v.any()),
                    userTitle: v.nullable(v.any()),
                    userURL: v.nullable(v.any()),
                  }),
                ),
              ),
              totalCommentsFound: v.pipe(v.number(), v.integer()),
              totalCommentsReturned: v.pipe(v.number(), v.integer()),
            }),
          ),
          status: v.string(),
        }),
      ),
    ),
}
