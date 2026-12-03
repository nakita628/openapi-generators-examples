import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userContentRouter = t.router({
  getUserContentByDateJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          debug: Schema.optionalKey(Schema.Struct({ version: Schema.optionalKey(Schema.Number) })),
          results: Schema.optionalKey(
            Schema.Struct({
              api_timestamp: Schema.optionalKey(Schema.String),
              comments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    approveDate: Schema.optionalKey(Schema.String),
                    assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    assetURL: Schema.optionalKey(Schema.String),
                    commentBody: Schema.optionalKey(Schema.String),
                    commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentSequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentTitle: Schema.optionalKey(Schema.String),
                    commentType: Schema.optionalKey(Schema.String),
                    createDate: Schema.optionalKey(Schema.String),
                    editorsSelection: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    lft: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    recommendationCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    replies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    replyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    rgt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    status: Schema.optionalKey(Schema.String),
                    statusID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    updateDate: Schema.optionalKey(Schema.String),
                    userDisplayName: Schema.optionalKey(Schema.String),
                    userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userLocation: Schema.optionalKey(Schema.String),
                    userTitle: Schema.optionalKey(Schema.String),
                    userURL: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
              totalCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalCommentsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserContentRecentJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          debug: Schema.optionalKey(Schema.Struct({ version: Schema.optionalKey(Schema.Number) })),
          results: Schema.optionalKey(
            Schema.Struct({
              api_timestamp: Schema.optionalKey(Schema.String),
              comments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    approveDate: Schema.optionalKey(Schema.String),
                    asset: Schema.optionalKey(
                      Schema.Struct({
                        'all-properties': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              description: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              properties: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                        ),
                        assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        assetTitle: Schema.optionalKey(Schema.String),
                        assetURL: Schema.optionalKey(Schema.String),
                        createDate: Schema.optionalKey(Schema.String),
                        labels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        properties: Schema.optionalKey(
                          Schema.Struct({
                            'automoderation-on': Schema.optionalKey(
                              Schema.Struct({
                                groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                taxonomyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            'comment-list-sort-editors': Schema.optionalKey(
                              Schema.Struct({
                                groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                taxonomyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            'reached-max-com-off': Schema.optionalKey(
                              Schema.Struct({
                                groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                taxonomyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                          }),
                        ),
                        source: Schema.optionalKey(Schema.String),
                        taxonomy: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        updateDate: Schema.optionalKey(Schema.String),
                        vendorID: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentBody: Schema.optionalKey(Schema.String),
                    commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentSequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentTitle: Schema.optionalKey(Schema.String),
                    commentType: Schema.optionalKey(Schema.String),
                    createDate: Schema.optionalKey(Schema.String),
                    display_name: Schema.optionalKey(Schema.String),
                    editorsSelection: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    location: Schema.optionalKey(Schema.String),
                    parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    recommendationCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    replies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    status: Schema.optionalKey(Schema.String),
                    statusID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    updateDate: Schema.optionalKey(Schema.String),
                    userDisplayName: Schema.optionalKey(Schema.String),
                    userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userLocation: Schema.optionalKey(Schema.String),
                    userTitle: Schema.optionalKey(Schema.String),
                    userURL: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              totalCommentsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserContentUrlJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          debug: Schema.optionalKey(Schema.Struct({ version: Schema.optionalKey(Schema.Number) })),
          results: Schema.optionalKey(
            Schema.Struct({
              api_timestamp: Schema.optionalKey(Schema.String),
              callerID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              comments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    approveDate: Schema.optionalKey(Schema.String),
                    commentBody: Schema.optionalKey(Schema.String),
                    commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentSequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentTitle: Schema.optionalKey(Schema.String),
                    commentType: Schema.optionalKey(Schema.String),
                    createDate: Schema.optionalKey(Schema.String),
                    depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    editorsSelection: Schema.optionalKey(Schema.Boolean),
                    parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    parentUserDisplayName: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    permID: Schema.optionalKey(Schema.String),
                    picURL: Schema.optionalKey(Schema.String),
                    recommendations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    recommendedFlag: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    replies: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    replyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    reportAbuseFlag: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    sharing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    status: Schema.optionalKey(Schema.String),
                    timespeople: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    trusted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    updateDate: Schema.optionalKey(Schema.String),
                    userDisplayName: Schema.optionalKey(Schema.String),
                    userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userLocation: Schema.optionalKey(Schema.String),
                    userTitle: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    userURL: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                  }),
                ),
              ),
              depthLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
              page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              replyLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sort: Schema.optionalKey(Schema.String),
              totalCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalCommentsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalEditorsSelectionFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalEditorsSelectionReturned: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
              totalParentCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalParentCommentsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalRecommendationsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalRecommendationsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalReplyCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalReplyCommentsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalReporterReplyCommentsFound: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
              totalReporterReplyCommentsReturned: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
            }),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserContentUserJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          debug: Schema.optionalKey(Schema.Struct({ version: Schema.optionalKey(Schema.Number) })),
          results: Schema.optionalKey(
            Schema.Struct({
              api_timestamp: Schema.optionalKey(Schema.String),
              comments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    approveDate: Schema.optionalKey(Schema.String),
                    asset: Schema.optionalKey(
                      Schema.Struct({
                        'all-properties': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              description: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              properties: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                        ),
                        assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        assetTitle: Schema.optionalKey(Schema.String),
                        assetURL: Schema.optionalKey(Schema.String),
                        createDate: Schema.optionalKey(Schema.String),
                        labels: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              labelID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              labelName: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        properties: Schema.optionalKey(
                          Schema.Struct({
                            'automoderation-off': Schema.optionalKey(
                              Schema.Struct({
                                groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                taxonomyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            'comment-list-sort-approvedate-desc': Schema.optionalKey(
                              Schema.Struct({
                                groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                taxonomyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            'reached-max-com-on': Schema.optionalKey(
                              Schema.Struct({
                                groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                taxonomyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                          }),
                        ),
                        source: Schema.optionalKey(Schema.String),
                        taxonomy: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        updateDate: Schema.optionalKey(Schema.String),
                        vendorID: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    commentBody: Schema.optionalKey(Schema.String),
                    commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentSequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    commentTitle: Schema.optionalKey(Schema.String),
                    commentType: Schema.optionalKey(Schema.String),
                    createDate: Schema.optionalKey(Schema.String),
                    editorsSelection: Schema.optionalKey(Schema.Boolean),
                    labels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    permid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    picURL: Schema.optionalKey(Schema.String),
                    recommendations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    replies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    replyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    status: Schema.optionalKey(Schema.String),
                    updateDate: Schema.optionalKey(Schema.String),
                    userDisplayName: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userLocation: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    userSubmittedDisplayName: Schema.optionalKey(Schema.String),
                    userSubmittedLocation: Schema.optionalKey(Schema.String),
                    userSubmittedTitle: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    userSubmittedURL: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    userTitle: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    userURL: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                  }),
                ),
              ),
              totalCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalCommentsReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
