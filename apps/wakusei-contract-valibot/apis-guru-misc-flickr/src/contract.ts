import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AlbumSchema,
  ContextPhotoSchema,
  GroupSchema,
  PersonSchema,
  PhotoSchema,
  SizeSchema,
  StatSchema,
  TopicReplySchema,
  TopicSchema,
} from './components'

export const contract = {
  getOauthAccessToken: oc
    .route({
      method: 'GET',
      path: '/oauth/access_token',
      tags: ['Public'],
      description: 'Returns an access token',
    })
    .input(
      v.object({
        oauth_consumer_key: v.string(),
        oauth_nonce: v.string(),
        oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        oauth_signature_method: v.string(),
        oauth_version: v.string(),
        oauth_signature: v.string(),
        oauth_verifier: v.string(),
        oauth_token: v.string(),
      }),
    )
    .output(v.string()),
  getOauthRequestToken: oc
    .route({
      method: 'GET',
      path: '/oauth/request_token',
      tags: ['Public'],
      description: 'Returns an oauth token and oauth token secret',
    })
    .input(
      v.object({
        oauth_consumer_key: v.string(),
        oauth_nonce: v.string(),
        oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        oauth_signature_method: v.string(),
        oauth_version: v.string(),
        oauth_signature: v.string(),
        oauth_callback: v.pipe(v.string(), v.regex(/^http.*$/)),
      }),
    )
    .output(v.string()),
  getRestMethodFlickrFavoritesGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.favorites.getContext',
      tags: ['Public'],
      description: "Returns next and previous favorites for a photo in a user's favorites",
    })
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          nextphoto: ContextPhotoSchema,
          prevphoto: ContextPhotoSchema,
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrFavoritesGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.favorites.getList',
      tags: ['Public'],
      description:
        "Returns a list of the user's favorite photos. Only photos which the calling user has permission to see are returned.",
    })
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.string(),
        min_fave_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_fave_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.number(),
          pages: v.number(),
          perpage: v.number(),
          photos: v.array(PhotoSchema),
          total: v.number(),
        }),
      ),
    ),
  getRestMethodFlickrGalleriesGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.galleries.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of photos in a gallery.',
    })
    .input(v.object({ api_key: v.string(), gallery_id: v.string() }))
    .output(v.partial(v.object({ photos: v.array(PhotoSchema) }))),
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.replies.getInfo',
      tags: ['Public'],
      description: 'Get information on a group topic reply',
    })
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        reply_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(v.partial(v.object({ reply: TopicReplySchema, stat: StatSchema }))),
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.topics.getInfo',
      tags: ['Public'],
      description: 'Get information about a group discussion topic',
    })
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(v.partial(v.object({ stat: StatSchema, topic: TopicSchema }))),
  getRestMethodFlickrGroupsDiscussTopicsGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.topics.getList',
      tags: ['Public'],
      description: 'Get a list of discussion topics in a group.',
    })
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          iconfarm: v.number(),
          iconserver: v.number(),
          ispoolmoderated: v.boolean(),
          lang: v.string(),
          members: v.number(),
          name: v.string(),
          page: v.number(),
          pages: v.number(),
          per_page: v.number(),
          privacy: v.number(),
          topics: v.array(TopicSchema),
          total: v.number(),
        }),
      ),
    ),
  getRestMethodFlickrGroupsGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.getInfo',
      tags: ['Public'],
      description: 'Get information about a group',
    })
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        group_path_alias: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ group: GroupSchema, stat: StatSchema }))),
  getRestMethodFlickrGroupsPoolsGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.pools.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a group pool',
    })
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          nextphoto: ContextPhotoSchema,
          prevphoto: ContextPhotoSchema,
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrGroupsPoolsGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.pools.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of pool photos for a given group',
    })
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      }),
    )
    .output(v.partial(v.object({ photos: v.array(PhotoSchema) }))),
  getRestMethodFlickrPeopleGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.people.getInfo',
      tags: ['Public'],
      description: 'Returns a person',
    })
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      }),
    )
    .output(v.partial(v.object({ person: PersonSchema, stat: StatSchema }))),
  getRestMethodFlickrPeopleGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.people.getPhotos',
      tags: ['Public'],
      description: "Return photos from the given user's photostream",
    })
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.string(),
        safe_search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        min_upload_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_upload_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        min_taken_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_taken_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        content_type: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        privacy_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.number(),
          pages: v.number(),
          perpage: v.number(),
          photos: v.array(PhotoSchema),
          total: v.number(),
        }),
      ),
    ),
  getRestMethodFlickrPhotolistGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photolist.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos in a photo list',
    })
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        photolist_id: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          nextphoto: ContextPhotoSchema,
          prevphoto: ContextPhotoSchema,
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrPhotosGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a photostream',
    })
    .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(
      v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          nextphoto: ContextPhotoSchema,
          prevphoto: ContextPhotoSchema,
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrPhotosGetExif: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getExif',
      tags: ['Public'],
      description:
        'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
    })
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        secret: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          photo: v.partial(
            v.object({
              camera: v.string(),
              exif: v.array(
                v.partial(
                  v.object({
                    label: v.string(),
                    raw: v.partial(v.object({ _content: v.string() })),
                    tag: v.string(),
                    tagspace: v.string(),
                    tagspaceid: v.string(),
                  }),
                ),
              ),
              farm: v.string(),
              id: v.string(),
              secret: v.string(),
              server: v.string(),
            }),
          ),
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrPhotosGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getInfo',
      tags: ['Public'],
      description: 'Returns a photo',
      successDescription: 'a photo',
    })
    .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(v.partial(v.object({ photo: PhotoSchema, stat: StatSchema }))),
  getRestMethodFlickrPhotosGetSizes: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getSizes',
      tags: ['Public'],
      description: 'Returns photo sizes',
      successDescription: 'Photo sizes',
    })
    .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(
      v.partial(
        v.object({
          sizes: v.partial(
            v.object({
              canblog: v.number(),
              candownload: v.number(),
              canprint: v.number(),
              sizes: v.array(SizeSchema),
            }),
          ),
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrPhotosLicensesGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.licenses.getInfo',
      tags: ['Public'],
      description: 'Fetches a list of available photo licenses for Flickr',
    })
    .input(v.object({ api_key: v.string() }))
    .output(
      v.partial(
        v.object({
          licenses: v.partial(
            v.object({
              license: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    url: v.string(),
                  }),
                ),
              ),
            }),
          ),
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrPhotosSearch: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.search',
      tags: ['Public'],
      description: 'Return a list of photos matching some criteria.',
    })
    .input(
      v.object({
        api_key: v.string(),
        text: v.optional(v.string()),
        tags: v.optional(v.string()),
        user_id: v.optional(v.string()),
        min_upload_date: v.optional(v.string()),
        max_upload_date: v.optional(v.string()),
        min_taken_date: v.optional(v.string()),
        max_taken_date: v.optional(v.string()),
        license: v.optional(v.string()),
        sort: v.optional(v.string()),
        privacy_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        bbox: v.optional(v.string()),
        accuracy: v.optional(v.string()),
        safe_search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        content_type: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        machine_tags: v.optional(v.string()),
        machine_tag_mode: v.optional(v.string()),
        group_id: v.optional(v.string()),
        contacts: v.optional(v.string()),
        woe_id: v.optional(v.string()),
        place_id: v.optional(v.string()),
        media: v.optional(v.string()),
        has_geo: v.optional(v.string()),
        geo_context: v.optional(v.string()),
        lat: v.optional(v.string()),
        lon: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        radius_units: v.optional(v.string()),
        is_commons: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        in_gallery: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_getty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.number(),
          pages: v.number(),
          perpage: v.number(),
          photos: v.array(PhotoSchema),
          total: v.number(),
        }),
      ),
    ),
  getRestMethodFlickrPhotosetsGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a set',
    })
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        photoset_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          nextphoto: ContextPhotoSchema,
          prevphoto: ContextPhotoSchema,
          stat: StatSchema,
        }),
      ),
    ),
  getRestMethodFlickrPhotosetsGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getList',
      tags: ['Public'],
      description: 'Returns the albums belonging to the specified user',
    })
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.number(),
          pages: v.number(),
          perpage: v.number(),
          photosets: v.array(AlbumSchema),
          total: v.number(),
        }),
      ),
    ),
  getRestMethodFlickrPhotosetsGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of photos in an album.',
    })
    .input(v.object({ api_key: v.string(), photoset_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(v.partial(v.object({ photoset: v.array(PhotoSchema) }))),
  getRestMethodFlickrTestEcho: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.test.echo',
      tags: ['Public'],
      description: 'Echos the input parameters back in the response',
    })
    .input(v.object({ api_key: v.string(), echo: v.optional(v.string()) }))
    .output(v.partial(v.object({ echo: v.partial(v.object({ _content: v.string() })) }))),
  postUpload: oc
    .route({
      method: 'POST',
      path: '/upload',
      tags: ['Public'],
      description: 'Uploads a new photo to Flickr',
    })
    .output(v.object({})),
}
