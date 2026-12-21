# VoxSplit Score · Editor guide

## [Your first score](https://www.voxsplit.com/developers/score#editor)

1. Name the piece “Four beats” and choose numbered notation in the workspace. Keep C major and 4/4. Close settings and put the cursor in the first bar.
2. Use a Latin keyboard. Press 3 A S D F, then G D S A, one key at a time. The 3 selects quarter notes. The letters enter pitches.
3. Expect two bars of four beats. Play, save and reopen the title under local scores. In an embedded editor the host site chooses where scores are saved.

## [Choose a score type](https://www.voxsplit.com/developers/score#formats)

1. Use numbered notation for a tune with lyrics, functional numbered notation for a tune with harmony, or a chord chart to lay out changes by beat.
2. Use a single staff for a violin line or a grand staff for both hands. For frets, choose fingerstyle guitar, guitar with vocals, electric guitar, ukulele or bass.
3. Choose drum kit, Chinese percussion, percussion ensemble, djembe or handpan. Try one beat and check that the input panel offers the expected pads.

## [Create, save and back up](https://www.voxsplit.com/developers/score#library)

1. Choose a template to create a score. Check the title of any existing score before saving changes.
2. Save, return to the workspace and select the title under local scores. Switching browser profiles or clearing site data can make these scores unavailable.
3. Before major changes, export MusicXML from the title menu. Open the downloaded file from the workspace and check its parts and final line.

## [Pitch, duration and rests](https://www.voxsplit.com/developers/score#notes)

1. Click an empty beat. Keys 1 to 5 select whole, half, quarter, eighth and sixteenth notes respectively. Choose shorter values on the Notes toolbar.
2. A S D F G H J enter scale degrees 1 through 7. Press 0 for a rest of the selected duration. After a note, ] raises an octave, [ lowers it and a period adds a dot.
3. Try 3 A 4 S D 3 G 0. Expect a quarter, two eighths, a quarter and a quarter rest. To change an earlier note, click it first.

## [Tuplets, stacks and slurs](https://www.voxsplit.com/developers/score#tuplets)

1. For three notes in one quarter beat, choose eighths, open Tuplets and select 3 in the time of 2. Enter three pitches and check their combined length.
2. For simultaneous notes, select the main digit, open the stack tool, choose degree and octave, then add the pitch. Adding 3 and 5 above 1 should leave the next beat in place.
3. Select the first note, enable multi-select, select the last note in the same voice and apply a slur. Inspect both sides of a line break. Use a tie for a sustained pitch.

## [Keys, meter and pickups](https://www.voxsplit.com/developers/score#meter)

1. Set the initial key and meter in Settings. For a later change, select the first affected bar and use the key or meter change tool.
2. To insert one bar of 2/4 in 4/4, select the bar and choose a meter change for this bar only. Enter two beats. Check that 4/4 returns, with a new empty bar added if needed.
3. For an incomplete first bar, enable Pickup in the header settings. Enter just the pickup notes and press Tab to move on without padding the bar with rests.

## [Staff and piano](https://www.voxsplit.com/developers/score#staff)

1. Choose single or grand staff and verify the key. Pick a duration, play the on-screen keyboard and check the line or space of each notehead.
2. For piano, enter the right hand on the upper staff. Click the target beat on the lower staff for the left hand. Test a bass note before continuing.
3. Preview the clefs, barlines and pedals. With different rhythms in each hand, compare the vertical alignment of simultaneous notes.

## [Guitar, bass and ukulele](https://www.voxsplit.com/developers/score#tab)

1. Choose the instrument, click a beat on the TAB staff, choose a duration and click a string and fret. Fret 0 plays an open string.
2. On a vocal chart, enter the tune and the guitar part separately. With global fret numbers off, select a string note and enable its individual fret number. Check the other crosses remain.
3. Try a hammer-on from fret 5 to 7 on one string. Select the first note and choose Hammer-on in Marks. Two identical frets on that string cannot form this hammer-on.

## [Chord charts and bass notes](https://www.voxsplit.com/developers/score#chords)

1. Create a chord chart and click the first beat cell. Choose root C and the major triad. Close the panel and check the beat position.
2. Put Am, F and G on the first beats of the next three bars. To change halfway through a 4/4 bar, enter the second chord in beat three.
3. For C/E, select the C cell and choose E under Bass. The slash changes the bass while C remains the root. Use stacked melody notes to specify exact voicings.

## [Percussion and handpan](https://www.voxsplit.com/developers/score#drums)

1. Choose quarter notes in a drum kit score. Alternate kick and snare twice on the pads. Check that each notehead lands at its expected position.
2. For a percussion ensemble, select the part before playing a pad. On djembe, compare the pad name and the stroke mark rather than relying on pitch alone.
3. Audition the center and outer tones on handpan before entering a bar. Use the notation symbol index to check which marks belong to each template.

## [Grace notes and marks](https://www.voxsplit.com/developers/score#grace)

1. Select a main note and choose a grace note before or after it. Click the small note and play a key to change its pitch. Reselect the large note to edit the melody.
2. Select a note, open Marks, choose a category and apply a symbol. Try an accent and then a different mark. Check the space above the note.
3. Check that the grace note is selected before deleting it. For a missing mark, check the symbol index for the current template and select an eligible note.

## [Barlines and repeat endings](https://www.voxsplit.com/developers/score#repeats)

1. Use the bar tools to set the start and end repeats. The repeat dots should face the passage to be repeated.
2. For alternate endings, select each ending bar and use the ending bracket tool to set its number and range. Try a short phrase first.
3. In preview, check that the numbers sit beneath the brackets and the common phrase comes before the endings. Inspect continuation lines after a wrap.

## [Select, copy and undo](https://www.voxsplit.com/developers/score#edit-selection)

1. Select a note, turn on multi-select and click the other notes. Check the selection count and highlighted part before editing.
2. Copy, exit multi-select, choose a destination note and paste. Check the insertion point and bar duration, particularly for dots, stacked pitches and slurs.
3. Undo immediately if the destination was wrong. Select the specific grace note or attachment before deleting it.

## [Verses and singer cues](https://www.voxsplit.com/developers/score#lyrics)

1. Enter the numbered melody first. Select the first sung note, open Text and then Smart lyrics. Enter one verse and apply automatic matching.
2. Test four syllables on four notes. Check both ends of the phrase and enter another verse from the same starting note. Its first syllable should align beneath the first verse.
3. At the solo entrance, enter Solo in the singer cue field and press Enter. Add Choir at the next entrance. Keep cues separate so they do not consume lyric notes.

## [Title, credits and expression](https://www.voxsplit.com/developers/score#header-text)

1. Use Settings to edit the header. The title menu handles files. Enter the lyricist and composer credits in the author field and enable right alignment.
2. Expand header display and enter a phrase such as “Dolce” in the expression field. Change the numerical tempo separately to adjust playback.
3. For changing meters, enable the header meter list. Preview the title, credits and meters for collisions.

## [Parts and parallel notation](https://www.voxsplit.com/developers/score#parts)

1. Add a part under Settings → Parts and notation. Select its name to set the instrument or notation. Use separate parts for independent musical lines.
2. For two readings of one melody, set a comparison view on that part. If the second line sounds an octave off, check its octave setting.
3. For a four-bar solo intro, enter 1-4 in Hidden bars for the other numbered parts and press Enter. Return to all parts and check bar 5. Clear the range to restore them.

## [Spacing and page breaks](https://www.voxsplit.com/developers/score#layout)

1. Open Layout and try four bars per line. For dense sixteenths, three verses or multiple parts, reduce bars per line before adjusting system and lyric spacing.
2. To start the chorus on a new line, select its first note and apply a line break in the bar tools. Check the start bar in Layout. Try equal widths for similar rhythms and automatic layout for uneven density.
3. Enable a page break for the line when needed. Export PDF and inspect both sides of the break for slurs, octave dots, ending numbers and the lowest verse.

## [Listen, preview and export](https://www.voxsplit.com/developers/score#playback)

1. Press Space to audition and again to stop. Listen slowly through pickups and meter changes. Preview hides editing controls. Return to Edit to make changes.
2. Use the title menu to export. Choose MusicXML for editing, PDF for printing, PNG for images, MIDI for a sequencer or WAV for listening.
3. Reopen MusicXML to check verses and parts. MIDI carries performance data and loses page layout. Open the PDF and inspect its last line and page count.

## [Keyboard shortcuts](https://www.voxsplit.com/developers/score#shortcuts)

1. A S D F G H J enter degrees, 1 through 5 set duration, 0 enters a rest, period adds a dot and brackets shift octaves. W raises a semitone by default. Backslash switches accidental direction.
2. Use arrow keys to move, Tab for the next bar and Escape to exit the current action. Space toggles playback and C starts from the beginning. Use Ctrl with C, V, Z or S to copy, paste, undo or save. On Mac use Command.
3. If keys do nothing, leave any text field, choose a Latin input source and click the score. Check the Shortcuts panel for custom bindings.

## [Troubleshooting](https://www.voxsplit.com/developers/score#trouble)

1. Missing a tool? Exit preview, check the template, tool category and active part, then select a note. A host application may restrict features.
2. Unexpected layout after import? Use Import score in the editor menu, check the key, parts and meter, then inspect bars per line. Keep the original, especially for MIDI or Guitar Pro conversions.
3. Missing a local score? Return to the original browser, profile and website. After site data is cleared, restore from an exported file or a backup provided by the host.
