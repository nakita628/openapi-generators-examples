import { initTRPC } from '@trpc/server'
import { oauthRouter } from './oauth'
import { restMethodFlickrFavoritesGetContextRouter } from './rest-method-flickr-favorites-get-context'
import { restMethodFlickrFavoritesGetListRouter } from './rest-method-flickr-favorites-get-list'
import { restMethodFlickrGalleriesGetPhotosRouter } from './rest-method-flickr-galleries-get-photos'
import { restMethodFlickrGroupsDiscussRepliesGetInfoRouter } from './rest-method-flickr-groups-discuss-replies-get-info'
import { restMethodFlickrGroupsDiscussTopicsGetInfoRouter } from './rest-method-flickr-groups-discuss-topics-get-info'
import { restMethodFlickrGroupsDiscussTopicsGetListRouter } from './rest-method-flickr-groups-discuss-topics-get-list'
import { restMethodFlickrGroupsGetInfoRouter } from './rest-method-flickr-groups-get-info'
import { restMethodFlickrGroupsPoolsGetContextRouter } from './rest-method-flickr-groups-pools-get-context'
import { restMethodFlickrGroupsPoolsGetPhotosRouter } from './rest-method-flickr-groups-pools-get-photos'
import { restMethodFlickrPeopleGetInfoRouter } from './rest-method-flickr-people-get-info'
import { restMethodFlickrPeopleGetPhotosRouter } from './rest-method-flickr-people-get-photos'
import { restMethodFlickrPhotolistGetContextRouter } from './rest-method-flickr-photolist-get-context'
import { restMethodFlickrPhotosGetContextRouter } from './rest-method-flickr-photos-get-context'
import { restMethodFlickrPhotosGetExifRouter } from './rest-method-flickr-photos-get-exif'
import { restMethodFlickrPhotosGetInfoRouter } from './rest-method-flickr-photos-get-info'
import { restMethodFlickrPhotosGetSizesRouter } from './rest-method-flickr-photos-get-sizes'
import { restMethodFlickrPhotosLicensesGetInfoRouter } from './rest-method-flickr-photos-licenses-get-info'
import { restMethodFlickrPhotosSearchRouter } from './rest-method-flickr-photos-search'
import { restMethodFlickrPhotosetsGetContextRouter } from './rest-method-flickr-photosets-get-context'
import { restMethodFlickrPhotosetsGetListRouter } from './rest-method-flickr-photosets-get-list'
import { restMethodFlickrPhotosetsGetPhotosRouter } from './rest-method-flickr-photosets-get-photos'
import { restMethodFlickrTestEchoRouter } from './rest-method-flickr-test-echo'
import { uploadRouter } from './upload'

const t = initTRPC.create()

export const appRouter = t.router({
  oauth: oauthRouter,
  restMethodFlickrFavoritesGetContext: restMethodFlickrFavoritesGetContextRouter,
  restMethodFlickrFavoritesGetList: restMethodFlickrFavoritesGetListRouter,
  restMethodFlickrGalleriesGetPhotos: restMethodFlickrGalleriesGetPhotosRouter,
  restMethodFlickrGroupsDiscussRepliesGetInfo: restMethodFlickrGroupsDiscussRepliesGetInfoRouter,
  restMethodFlickrGroupsDiscussTopicsGetInfo: restMethodFlickrGroupsDiscussTopicsGetInfoRouter,
  restMethodFlickrGroupsDiscussTopicsGetList: restMethodFlickrGroupsDiscussTopicsGetListRouter,
  restMethodFlickrGroupsGetInfo: restMethodFlickrGroupsGetInfoRouter,
  restMethodFlickrGroupsPoolsGetContext: restMethodFlickrGroupsPoolsGetContextRouter,
  restMethodFlickrGroupsPoolsGetPhotos: restMethodFlickrGroupsPoolsGetPhotosRouter,
  restMethodFlickrPeopleGetInfo: restMethodFlickrPeopleGetInfoRouter,
  restMethodFlickrPeopleGetPhotos: restMethodFlickrPeopleGetPhotosRouter,
  restMethodFlickrPhotolistGetContext: restMethodFlickrPhotolistGetContextRouter,
  restMethodFlickrPhotosGetContext: restMethodFlickrPhotosGetContextRouter,
  restMethodFlickrPhotosGetExif: restMethodFlickrPhotosGetExifRouter,
  restMethodFlickrPhotosGetInfo: restMethodFlickrPhotosGetInfoRouter,
  restMethodFlickrPhotosGetSizes: restMethodFlickrPhotosGetSizesRouter,
  restMethodFlickrPhotosLicensesGetInfo: restMethodFlickrPhotosLicensesGetInfoRouter,
  restMethodFlickrPhotosSearch: restMethodFlickrPhotosSearchRouter,
  restMethodFlickrPhotosetsGetContext: restMethodFlickrPhotosetsGetContextRouter,
  restMethodFlickrPhotosetsGetList: restMethodFlickrPhotosetsGetListRouter,
  restMethodFlickrPhotosetsGetPhotos: restMethodFlickrPhotosetsGetPhotosRouter,
  restMethodFlickrTestEcho: restMethodFlickrTestEchoRouter,
  upload: uploadRouter,
})
