# Text to fill in

Write one rough line under each `Yours:`, the way you would say it to a colleague.
Any language, typos and broken grammar are fine. I only fix grammar and facts.

- Leave `Yours:` empty to keep the current text.
- Write `-` to delete the item.
- Write `?` if you are not sure, and I will ask.

Photos: put them in `docs/photos/` (any size, any format; they are not published from there).
Under each project, `Photo:` takes the file name and one rough line on what it shows. Phone photos
are fine. Leave it empty if you have none.

The current text is quoted above each line, so you can see what you are replacing.
Already cut (no need to write anything): the footer colophon, the tool badge row
(tests · packaged · docs …), the tool descriptions on the home page, the figure legends on
/projects/, the page subtitles on News, Publications, Talks and Beyond, the "connect what the data
predict to experiments at the bench" clause and the "command line and a lab bench" line.


## 1. Home page

### 1.1 Intro under your name
Shown right after "Microbiome scientist, PhD", so it should not start with the same words.

> Microbiome scientist with a PhD in bioinformatics and microbiology from Wageningen University &
> Research. In my PhD I studied bacteria living in marine sponges, mostly Acidobacteriota, and the
> natural products they could make. I build pipelines and open-source tools in Nextflow, Python and R.

Yours:


### 1.2 Figure legends under the three research panels (only on the home page now)
One short line on what the picture shows. `-` removes it.

a. Cultivation
> Nutrients encoded in the metagenome and expressed in the metatranscriptome set the isolation media.

Yours:

b. Host adaptations
> Domains enriched in host-associated lineages (orange) once phylogeny is accounted for.

Yours:

c. Biosynthetic potential
> Public genomes cleaned to species level, then mined for biosynthetic gene clusters (BGCs).

Yours:


## 2. Projects
One photo per project goes on its page, under the scheme, with a plain caption.

The short line shows on the /projects/ cards. One or two sentences: what it is and what you did.

### 2.1 Targeted isolation from *Geodia barretti*
> I planned and led a year-long isolation study of bacteria from the sponge Geodia barretti. I used
> metagenomics and metatranscriptomics to predict what the uncultured lineages need, designed the
> media from these predictions and ran the cultivation myself.

Yours:

The project page ends with "Some of the isolates showed new physiological properties." A reader
looks here for the result. What can you say? How many isolates, which lineages, which media
worked. Or `-` to leave the result out until the paper is out.

Yours:


Photo:

### 2.2 Host adaptations of marine *Acidobacteriota*
> I analyzed 488 marine Acidobacteriota genomes from 16 families to separate host adaptation from
> shared ancestry, using Pfam domain profiles, phylogenomics and machine learning.

Yours:


Photo:

### 2.3 Global biosynthetic potential of *Acidobacteriota*
> I built a Nextflow pipeline to clean and dereplicate 19,720 public Acidobacteriota MAGs, and
> mined them for biosynthetic gene clusters across all biomes where the phylum lives.

Yours:


Photo:

### 2.4 DEDENNE-DB
> A database of the Pfam domains found in the unannotated parts of NRPS and PKS enzymes across
> antiSMASH-DB, with a web application to explore it.

Yours:


Photo:

### 2.5 Natural products of *Dictyota*
Card:
> Transcriptomics and genome mining of the Dictyota genome for natural products.

Yours:

The project page has one sentence. Anything to add (what you found, who you work with)?

Yours:


Photo:

### 2.6 AirPCR
> A PCR machine that runs on hot air. It started with my idea to run PCR in a kitchen air fryer, and
> we are now building a dedicated machine.

Yours:


Photo:

### 2.7 Vuurtoren
> An open-source app for learning Dutch by reading, for desktop, mobile and the browser, with
> spaced-repetition flashcards and grammar notes.

Yours:


Photo:

## 3. Tools
One line each: what it does, and if you like, why you wrote it.

### Main tools
MAG Cleaning Pipeline
> A Nextflow pipeline that turns a folder of metagenome-assembled genomes into a clean,
> dereplicated set with GTDB-Tk taxonomy.

Yours:

BGCViz
> Compares the BGC predictions of six tools, antiSMASH among them, and shows on a circular genome
> plot where they agree and where only one tool found a cluster.

Yours:

rRNADif
> Measures how much the 16S rRNA copies within one genome differ from each other. This variation
> can bias diversity estimates from amplicon data.

Yours:

### Smaller tools
ashelper
> Turns antiSMASH and BiG-SCAPE output into iTOL annotation files.

Yours:

pfam_tools
> Scans proteomes against Pfam-A and builds a quality-filtered presence/absence matrix of domains,
> with GO annotation.

Yours:

bigscape-pfam-explorer
> Takes a BiG-SCAPE database and a Pfam domain, and shows which other domains occur with it across
> BGC families.

Yours:

Arrower
> Draws arrow diagrams of gene clusters from a GenBank file as SVG. I ported the abandoned Python 2
> script to Python 3, gave it a proper command line and added arrow coloring by category, with a
> legend.

Yours:

efi-reheader
> Gives the sequences in a protein FASTA short UniProt-style IDs for EFI-EST and writes a table to
> map them back.

Yours:

metaWRAP (contribution)
> A widely used pipeline for metagenome binning and analysis. I contributed processing of nanopore
> reads.

Yours:

hrmR
> A Shiny app for high resolution melting analysis from raw RFU data.

Yours:

DEDENNE-DB is a live web app but is not on the Tools page. Add it? (yes / no)

Yours:


## 4. Contact, "What I'm open to"

Microbiome research roles
> Metagenomics and metatranscriptomics, natural products and genome mining, pipelines and tooling,
> in industry or in research.

Yours:

Questions about the tools
> Issues and feature requests are welcome.

Yours:

Collaborations
> Microbiome bioinformatics and natural product discovery.

Yours:


## 5. CV

Profile (it repeats the home intro word for word)
> Microbiome scientist with a PhD in bioinformatics and microbiology from Wageningen University &
> Research. I build pipelines and open-source tools in Nextflow, Python and R, and connect what the
> data predict to experiments.

Yours:

Teaching, used twice
> Assisted with providing practical advice for students during the assignments

Yours:


## 6. Beyond
The page is now linked from the footer ("Beyond the lab"), not the nav. Two or three true
sentences are enough. I suggest dropping the random facts block.

Water Polo
> Team sport, strategy, intensity. Been hooked since I first tried it.

Yours:

Multi-day Hiking
> It's always nice to have a challenging hike with spectacular views and serene nature. The kind of
> reset you can't get anywhere else.

Yours:

Reading Sci-Fi
> Can disappear into worlds for days. Current favorite: Adrian Tchaikovsky's Children of Time series.

Yours:

Random facts block (music in code, Bob the cactus, the -80 freezer). Keep or `-`?

Yours:

Photo for the Beyond page (water polo, a hike, anything):


## 7. News and talks

Food Systems Microbiomes 2025 title, now a question
> What do sponge bacteria have in common with the food?

Yours:

ECMNP 2025 talk
> Presented our work towards the comprehensive analysis and description of Acidobacteriota,
> focusing on their biosynthetic potential, especially in marine environments

Yours:

BioSB talk
> Presented our work regarding large-scale metagenomics analysis of Acidobacteriota

Yours:
