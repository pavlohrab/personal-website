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

Microbiome scientist with a PhD in bioinformatics and microbiology from Wageningen University & Research. In my PhD I studied bacteria living in marine sponges, mostly Acidobacteriota, and the natural products they  make. I build pipelines and open-source tools in Nextflow, Python and R.
### 1.2 Figure legends under the three research panels (only on the home page now)
One short line on what the picture shows. `-` removes it.

a. Cultivation
> Nutrients encoded in the metagenome and expressed in the metatranscriptome set the isolation media.

Yours:
We looked at the genes and which are expressed to design media for the uncultured bacteria in the sponge.

b. Host adaptations
> Domains enriched in host-associated lineages (orange) once phylogeny is accounted for.

Yours:
We found that the bacteria in the sponge have unique genes, that make them adapted to the host
c. Biosynthetic potential
> Public genomes cleaned to species level, then mined for biosynthetic gene clusters (BGCs).

Yours:
Collected public genomes of Acidobacteriota and looked for the genes that make natural products.

## 2. Projects
One photo per project goes on its page, under the scheme, with a plain caption.

The short line shows on the /projects/ cards. One or two sentences: what it is and what you did.

### 2.1 Targeted isolation from *Geodia barretti*
> I planned and led a year-long isolation study of bacteria from the sponge Geodia barretti. I used
> metagenomics and metatranscriptomics to predict what the uncultured lineages need, designed the
> media from these predictions and ran the cultivation myself.

Yours:
I planned and led a year-long isolation study of bacteria from the sponge Geodia barretti. I used there a metagenomics and metatranscriptomics data to predict what the uncultured lineages need and designed hte medium

The project page ends with "Some of the isolates showed new physiological properties." A reader
looks here for the result. What can you say? How many isolates, which lineages, which media
worked. Or `-` to leave the result out until the paper is out.

Yours:
We obtaine 263 isolated from

Suggested from the thesis (Chapter 4 abstract). Take what you like, or write `ok` to use it:

Card:
> We used the genomes of the sponge bacteria and the metabolites prevalent in sponges to design
> media for hsot-associated bacteria. Twelve months of cultivation gave 263 isolates,
> including nine new species. 

Result, in place of "Some of the isolates showed new physiological properties.":
> We obtained 263 isolates from three phyla, Actinomycetota, Bacteroidota and Pseudomonadota, and
> nine of them are previously undescribed species. Incubation time mattered more than the carbon
> source. The dominant symbionts, *Acidobacteriota* among them, did not grow. A metabolic model of
> one *Acidobacteriota* MAG suggests they need lysine, heme and pyrimidines.

Fact to check: the project page says "I sequenced and analyzed the *Geodia barretti* microbiome
with metagenomics and metatranscriptomics". In the thesis the metagenomes and metatranscriptomes
come from earlier work, and you mined 43 MAGs together with published metabolomics of the sponge
tissue. Suggested: "I mined 43 MAGs from *Geodia barretti* for pathways that break down compounds
stored in the sponge tissue, such as taurine, carnitine and creatinine, and designed the media from
these predictions."

Yours:
Do as you suggested "I mined 43 MAGs from *Geodia barretti* for pathways that utilize compounds stored in the sponge tissue, such as taurine, carnitine and creatinine, and designed the media from these predictions."

Photo:


### 2.2 Host adaptations of marine *Acidobacteriota*
> I analyzed 488 marine Acidobacteriota genomes from 16 families to separate host adaptation from
> shared ancestry, using Pfam domain profiles, phylogenomics and machine learning.

Yours:


Suggested from the thesis (Chapter 3 abstract):
> I compared 488 marine *Acidobacteriota* genomes from 16 families. Host association evolved
> several times, and each family got there with different genes. A small set of genes, for defense
> and repair, nitrogen and energy metabolism and sensing, is shared by host-associated genomes
> across families.

Note: your legend line says "bacteria in the sponge". The genomes come from sponges and corals.

Yours:

doas you suggested.
Photo:

### 2.3 Global biosynthetic potential of *Acidobacteriota*
> I built a Nextflow pipeline to clean and dereplicate 19,720 public Acidobacteriota MAGs, and
> mined them for biosynthetic gene clusters across all biomes where the phylum lives.

Yours:


Suggested from the thesis (Chapter 2 abstract), built on your own legend line:
> I collected 19,720 public *Acidobacteriota* genomes and looked for the genes that make natural
> products. Some families, such as *Acanthopleuribacteraceae*, are as rich in these genes as
> well-known producers. Soil *Acidobacteriota* carry the most clusters, and those living in sponges
> and corals carry more clusters for halogenated compounds.

Yours:

do as you suggested.
Photo:

### 2.4 DEDENNE-DB
> A database of the Pfam domains found in the unannotated parts of NRPS and PKS enzymes across
> antiSMASH-DB, with a web application to explore it.

Yours:
it;s okay as is

Photo:

### 2.5 Natural products of *Dictyota*
Card:
> Transcriptomics and genome mining of the Dictyota genome for natural products.

Yours:
..., focusing on terpenes suring the heat shock.

Yours:


Photo:

### 2.6 AirPCR
> A PCR machine that runs on hot air. It started with my idea to run PCR in a kitchen air fryer, and
> we are now building a dedicated machine.

Yours:
I sideproject, when we expored the possiblity of running a PCR in a kitchen air fryer. The project involved two popular scince acticles and now we are writing a paper. More outcomes to come.

Photo:

### 2.7 Vuurtoren
> An open-source app for learning Dutch by reading, for desktop, mobile and the browser, with
> spaced-repetition flashcards and grammar notes.

Yours:
Do as you wrote. The website is live and I wrote it myself, you can add a sentence or two form there?

Photo:

## 3. Tools
One line each: what it does, and if you like, why you wrote it.

### Main tools
MAG Cleaning Pipeline
> A Nextflow pipeline that turns a folder of metagenome-assembled genomes into a clean,
> dereplicated set with GTDB-Tk taxonomy.

Yours:
Part of my Acidobacteriota work, pipeline used to clean and dereplicate MAGs.
BGCViz
> Compares the BGC predictions of six tools, antiSMASH among them, and shows on a circular genome
> plot where they agree and where only one tool found a cluster.

Yours:
Shiny app that compares the BGC predictions of six tools, so you can see which cluster are gound with which tool.

rRNADif
> Measures how much the 16S rRNA copies within one genome differ from each other. This variation
> can bias diversity estimates from amplicon data.

Yours:
Genomes usually have multiple copies of the 16S rRNA gene, and they can differ. This tool measures how much they differ, which is important for diversity estimates.

### Smaller tools
ashelper
> Turns antiSMASH and BiG-SCAPE output into iTOL annotation files.

Yours:
Makes it easier to visualize antiSMASH and BiG-SCAPE output in iTOL. Used in my Acidobacteriota work.

pfam_tools
> Scans proteomes against Pfam-A and builds a quality-filtered presence/absence matrix of domains,
> with GO annotation.

Yours:
A collection of scripts used to scan proteomes against Pfam-A and build a quality-filtered matrices. Parallelized for multiple genomes/metagenomes.

bigscape-pfam-explorer
> Takes a BiG-SCAPE database and a Pfam domain, and shows which other domains occur with it across
> BGC families.

Yours:
Small analysis tool, used to see which domains co-occur within different Gene Cluster Fanilies from BiG-SCAPE.

Arrower
> Draws arrow diagrams of gene clusters from a GenBank file as SVG. I ported the abandoned Python 2
> script to Python 3, gave it a proper command line and added arrow coloring by category, with a
> legend.

Yours:
Part of my Acidobacteriota work, used to draw arrow diagrams of gene clusters. I ported the abandoned Python 2 script to Python 3, gave it a proper command line and added arrow coloring by category.
efi-reheader
> Gives the sequences in a protein FASTA short UniProt-style IDs for EFI-EST and writes a table to
> map them back.

Yours:
Gives the sequences in a protein FASTA short UniProt-style IDs for EFI-EST.
metaWRAP (contribution)
> A widely used pipeline for metagenome binning and analysis. I contributed processing of nanopore
> reads.

Yours:
I contributed processing of nanopore reads to the metaWRAP pipeline, which is widely used for metagenome binning and analysis.
hrmR
> A Shiny app for high resolution melting analysis from raw RFU data.

Yours:
Shiny app for high resolution melting analysis from raw RFU data, used in my lab for qPCR experiments.

DEDENNE-DB is a live web app but is not on the Tools page. Add it? (yes / no)

Yours:
no


## 4. Contact, "What I'm open to"

Microbiome research roles
> Metagenomics and metatranscriptomics, natural products and genome mining, pipelines and tooling,
> in industry or in research.

Yours:
I am open to  roles in microbiome research, or consulting metagenomics and metatranscriptomics analyses. My expertise  lies in natural products biosynthesis and genome mining tools, especially in the context of underexplored lineages and environments.

Questions about the tools
> Issues and feature requests are welcome.

Yours:
do the same
Collaborations
> Microbiome bioinformatics and natural product discovery.

Yours:
I am open to collaborations in microbiome bioinformatics and natural product discovery.

## 5. CV

Profile (it repeats the home intro word for word)
> Microbiome scientist with a PhD in bioinformatics and microbiology from Wageningen University &
> Research. I build pipelines and open-source tools in Nextflow, Python and R, and connect what the
> data predict to experiments.

Yours:
Yes do teh same
Teaching, used twice
> Assisted with providing practical advice for students during the assignments

Yours:
Yes, do the same

## 6. Beyond
The page is now linked from the footer ("Beyond the lab"), not the nav. Two or three true
sentences are enough. I suggest dropping the random facts block.

Water Polo
> Team sport, strategy, intensity. Been hooked since I first tried it.

Yours:
I like to play a waterpolo 

Multi-day Hiking
> It's always nice to have a challenging hike with spectacular views and serene nature. The kind of
> reset you can't get anywhere else.

Yours:
I like to play water polo.
Reading Sci-Fi
> Can disappear into worlds for days. Current favorite: Adrian Tchaikovsky's Children of Time series.

Yours:

Random facts block (music in code, Bob the cactus, the -80 freezer). Keep or `-`?

Yours:-

Photo for the Beyond page (water polo, a hike, anything):


## 7. News and talks

Food Systems Microbiomes 2025 title, now a question
> What do sponge bacteria have in common with the food?

Yours:
keep it

ECMNP 2025 talk
> Presented our work towards the comprehensive analysis and description of Acidobacteriota,
> focusing on their biosynthetic potential, especially in marine environments

Yours:
keep it

BioSB talk
> Presented our work regarding large-scale metagenomics analysis of Acidobacteriota

Yours:
keep it
