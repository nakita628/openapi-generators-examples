import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CinemaDetailSearchCinemaName: t.procedure
    .input(v.object({ cinema_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchallParam: t.procedure
    .input(v.object({ param: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchallParam: t.procedure
    .input(v.object({ param: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSearchId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyCreditsSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyCreditsSearchallParam: t.procedure
    .input(v.object({ param: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchCompanyName: t.procedure
    .input(v.object({ company_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographyTypeSearchFilmographyDescription: t.procedure
    .input(v.object({ filmography_description: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchallParam: t.procedure
    .input(v.object({ param: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreTypeSearchGenreDescription: t.procedure
    .input(v.object({ genre_description: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchallMovieGenreType: t.procedure
    .input(v.object({ movie_genre_type: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobSearchJobTitle: t.procedure.input(v.object({ job_title: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobSearchallCompanyName: t.procedure
    .input(v.object({ company_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaSearchallUser: t.procedure.input(v.object({ user: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MovieCastSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MovieCastSearchallParam: t.procedure.input(v.object({ param: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MovieSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NewsSearchTitle: t.procedure.input(v.object({ title: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PeopleSearchUser: t.procedure.input(v.object({ user: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ShowtimeSearchallParam: t.procedure.input(v.object({ param: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WatchlistSearchMovieTitle: t.procedure
    .input(v.object({ movie_title: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchlistSearchallParam: t.procedure.input(v.object({ param: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
