# Adding albums to Jewelcase

Instructions for Claude when helping me add albums. The data format is described in CLAUDE.md, section 5.

---

## What I'll give you

- An artist and album, e.g. `Radiohead – In Rainbows`, or a Spotify album link
- Often several at once, one per line
- Sometimes my rating, moods or tags, e.g. `Radiohead – In Rainbows, 9.4, Walk/Focus`

## What you give back

1. **One JSON object per album**, formatted exactly like the example entry in CLAUDE.md, with all 11 fields in the same order. Put several albums in a single code block, comma-separated, so I can paste them straight into the array in `data/albums.json`. In Claude Code, add them to the end of the array yourself and check that the file is still valid JSON.
2. **The cover filename** for each album, so I know what to save the image as.
3. **A short "check these" list** under the code: anything uncertain, any guess, and any new genre or tag you introduced.

## Field by field

| Field | How to fill it |
|---|---|
| `artist`, `title` | As shown on Spotify, including edition notes such as `(Deluxe)` if that's the version I saved |
| `cover` | `artist-title.jpg`: lowercase, spaces replaced by hyphens, other punctuation kept (see CLAUDE.md) |
| `type` | `Album`, `EP` or `Live`. Nothing else |
| `release_year` | **Original** release year, not a remaster or reissue. If Spotify only has a later edition, still use the original year and mention it |
| `main_genre` | **Reuse an existing `main_genre` value from `data/albums.json` whenever one fits.** Only suggest a new one if nothing fits, and flag it |
| `rating` | **Mine only.** If I didn't give one, use `null` and remind me |
| `runtime` | `"N tracks, X minutes and Y seconds"`, or `"N tracks, 1 hour and X minutes"` if it's over an hour. Count from the actual tracklist |
| `tags` | 4–10 tags. **Reuse existing tags** from `data/albums.json` (check spelling and hyphenation). Mix sub-genres and vibe words, like the existing entries. Flag any new tag |
| `mood` | Use mine if I gave them. Otherwise **suggest** moods from the fixed list (Allstar, Work, Focus, Relax, Walk, Workout, Dance, Spicy, Romantic, Hearth, Sleep), mark them as suggestions in the check list, and never suggest `Allstar` (that's for me to give). If you're unsure, use `["placeholder"]` |
| `tracklist` | Every track as `"Title (m:ss)"`, in album order, matching the edition on Spotify |

## Research rules

- **Look everything up with web search.** Don't fill in years, tracklists or durations from memory. Good sources: Spotify's album page, Discogs, MusicBrainz, Wikipedia, Bandcamp, AllMusic.
- If an album name is ambiguous (several editions, or the same title by different artists), pick the edition that's on Spotify and say which one you chose.
- If sources disagree, go with the most reliable one and mention the disagreement.
- Never present a guess as a fact. Put it in the check list.

## Cover images

I save covers myself into `images/`, as real JPEGs (not a PNG or WebP renamed to `.jpg`), at most 1000px square and ideally under ~200 KB. Spotify's own cover image (640×640) is ideal. Just tell me the filename to use.

## Finishing placeholder albums

If I ask you to "finish" albums, look for entries with `"mood": ["placeholder"]` or the tags `"xxxxxxxxxxx"`, `"Something"` or `""`. Suggest moods and tags for each, as suggestions for me to approve, not as final edits.
