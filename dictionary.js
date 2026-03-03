const DICT = {
  "Escherichia coli": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Enterobacteriaceae", Genus:"Escherichia", Species:"coli"
  },
  "Salmonella enterica": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Enterobacteriaceae", Genus:"Salmonella", Species:"enterica"
  },
  "Shigella flexneri": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Enterobacteriaceae", Genus:"Shigella", Species:"flexneri"
  },
  "Klebsiella pneumoniae": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Enterobacteriaceae", Genus:"Klebsiella", Species:"pneumoniae"
  },
  "Enterobacter cloacae": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Enterobacteriaceae", Genus:"Enterobacter", Species:"cloacae"
  },
  "Serratia marcescens": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Enterobacteriaceae", Genus:"Serratia", Species:"marcescens"
  },
  "Proteus mirabilis": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Morganellaceae", Genus:"Proteus", Species:"mirabilis"
  },
  "Yersinia pestis": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Enterobacterales", Family:"Yersiniaceae", Genus:"Yersinia", Species:"pestis"
  },
  "Vibrio cholerae": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Vibrionales", Family:"Vibrionaceae", Genus:"Vibrio", Species:"cholerae"
  },
  "Pseudomonas aeruginosa": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Pseudomonadales", Family:"Pseudomonadaceae", Genus:"Pseudomonas", Species:"aeruginosa"
  },
  "Acinetobacter baumannii": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Pseudomonadales", Family:"Moraxellaceae", Genus:"Acinetobacter", Species:"baumannii"
  },
  "Legionella pneumophila": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Legionellales", Family:"Legionellaceae", Genus:"Legionella", Species:"pneumophila"
  },
  "Haemophilus influenzae": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Pasteurellales", Family:"Pasteurellaceae", Genus:"Haemophilus", Species:"influenzae"
  },
  "Bordetella pertussis": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Betaproteobacteria",
    Order:"Burkholderiales", Family:"Alcaligenaceae", Genus:"Bordetella", Species:"pertussis"
  },
  "Neisseria meningitidis": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Betaproteobacteria",
    Order:"Neisseriales", Family:"Neisseriaceae", Genus:"Neisseria", Species:"meningitidis"
  },
  "Neisseria gonorrhoeae": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Betaproteobacteria",
    Order:"Neisseriales", Family:"Neisseriaceae", Genus:"Neisseria", Species:"gonorrhoeae"
  },
  "Brucella melitensis": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Alphaproteobacteria",
    Order:"Hyphomicrobiales", Family:"Brucellaceae", Genus:"Brucella", Species:"melitensis"
  },
  "Rickettsia rickettsii": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Alphaproteobacteria",
    Order:"Rickettsiales", Family:"Rickettsiaceae", Genus:"Rickettsia", Species:"rickettsii"
  },
  "Francisella tularensis": {
    Domain:"Bacteria", Phylum:"Proteobacteria", Class:"Gammaproteobacteria",
    Order:"Thiotrichales", Family:"Francisellaceae", Genus:"Francisella", Species:"tularensis"
  },
  "Campylobacter jejuni": {
    Domain:"Bacteria", Phylum:"Campylobacterota", Class:"Campylobacteria",
    Order:"Campylobacterales", Family:"Campylobacteraceae", Genus:"Campylobacter", Species:"jejuni"
  },
  "Helicobacter pylori": {
    Domain:"Bacteria", Phylum:"Campylobacterota", Class:"Campylobacteria",
    Order:"Campylobacterales", Family:"Helicobacteraceae", Genus:"Helicobacter", Species:"pylori"
  },

  "Staphylococcus aureus": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Bacillales", Family:"Staphylococcaceae", Genus:"Staphylococcus", Species:"aureus"
  },
  "Staphylococcus epidermidis": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Bacillales", Family:"Staphylococcaceae", Genus:"Staphylococcus", Species:"epidermidis"
  },
  "Streptococcus pyogenes": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Lactobacillales", Family:"Streptococcaceae", Genus:"Streptococcus", Species:"pyogenes"
  },
  "Streptococcus pneumoniae": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Lactobacillales", Family:"Streptococcaceae", Genus:"Streptococcus", Species:"pneumoniae"
  },
  "Enterococcus faecalis": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Lactobacillales", Family:"Enterococcaceae", Genus:"Enterococcus", Species:"faecalis"
  },
  "Listeria monocytogenes": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Bacillales", Family:"Listeriaceae", Genus:"Listeria", Species:"monocytogenes"
  },
  "Bacillus subtilis": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Bacillales", Family:"Bacillaceae", Genus:"Bacillus", Species:"subtilis"
  },
  "Bacillus anthracis": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Bacillales", Family:"Bacillaceae", Genus:"Bacillus", Species:"anthracis"
  },
  "Clostridium botulinum": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Clostridia",
    Order:"Eubacteriales", Family:"Clostridiaceae", Genus:"Clostridium", Species:"botulinum"
  },
  "Clostridium tetani": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Clostridia",
    Order:"Eubacteriales", Family:"Clostridiaceae", Genus:"Clostridium", Species:"tetani"
  },
  "Clostridioides difficile": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Clostridia",
    Order:"Eubacteriales", Family:"Peptostreptococcaceae", Genus:"Clostridioides", Species:"difficile"
  },
  "Lactobacillus acidophilus": {
    Domain:"Bacteria", Phylum:"Firmicutes", Class:"Bacilli",
    Order:"Lactobacillales", Family:"Lactobacillaceae", Genus:"Lactobacillus", Species:"acidophilus"
  },

  "Mycobacterium tuberculosis": {
    Domain:"Bacteria", Phylum:"Actinobacteria", Class:"Actinobacteria",
    Order:"Mycobacteriales", Family:"Mycobacteriaceae", Genus:"Mycobacterium", Species:"tuberculosis"
  },
  "Mycobacterium leprae": {
    Domain:"Bacteria", Phylum:"Actinobacteria", Class:"Actinobacteria",
    Order:"Mycobacteriales", Family:"Mycobacteriaceae", Genus:"Mycobacterium", Species:"leprae"
  },
  "Corynebacterium diphtheriae": {
    Domain:"Bacteria", Phylum:"Actinobacteria", Class:"Actinobacteria",
    Order:"Corynebacteriales", Family:"Corynebacteriaceae", Genus:"Corynebacterium", Species:"diphtheriae"
  },

  "Bacteroides fragilis": {
    Domain:"Bacteria", Phylum:"Bacteroidetes", Class:"Bacteroidia",
    Order:"Bacteroidales", Family:"Bacteroidaceae", Genus:"Bacteroides", Species:"fragilis"
  },
  "Treponema pallidum": {
    Domain:"Bacteria", Phylum:"Spirochaetes", Class:"Spirochaetia",
    Order:"Spirochaetales", Family:"Spirochaetaceae", Genus:"Treponema", Species:"pallidum"
  },
  "Borrelia burgdorferi": {
    Domain:"Bacteria", Phylum:"Spirochaetes", Class:"Spirochaetia",
    Order:"Spirochaetales", Family:"Borreliaceae", Genus:"Borrelia", Species:"burgdorferi"
  },
  "Chlamydia trachomatis": {
    Domain:"Bacteria", Phylum:"Chlamydiae", Class:"Chlamydiia",
    Order:"Chlamydiales", Family:"Chlamydiaceae", Genus:"Chlamydia", Species:"trachomatis"
  }
};