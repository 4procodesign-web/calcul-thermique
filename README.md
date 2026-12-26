# Calcul thermique : U et H

Application pour calculer et vérifier le coefficient **U** d'une paroi (Module 1) et le coefficient de transfert **H** d'une façade ou d'un bâtiment (Module 2).

## Ouvrir l'application

- **Sur PC** : double-cliquez sur `index.html`. Il n'y a rien à installer et l'application fonctionne sans internet.
- **Sur smartphone** : ouvrez https://4procodesign-web.github.io/calcul-thermique/ puis, dans le menu du navigateur, choisissez « Ajouter à l'écran d'accueil ». Après une première ouverture avec internet, l'application fonctionne hors ligne. Une nouvelle version apparaît à la deuxième ouverture.

Vos projets restent dans l'appareil : rien n'est envoyé sur internet. Pour passer un projet du PC au téléphone, exportez-le puis importez-le.

Pour découvrir l'application : onglet **Aide**, puis **Ouvrir l'exemple**.

## Module 1 : U d'une paroi

1. Ajoutez une paroi, puis choisissez son type et le flux de chaleur.
2. Ajoutez les couches **de l'extérieur vers l'intérieur**. Les flèches ↑ ↓ changent l'ordre.
3. Pour chaque couche, choisissez la donnée connue :
   - **Épaisseur + λ** : épaisseur en cm, λ en W/(m·K). La virgule est acceptée.
   - **R connue** : résistance en m²·K/W.
   - **Lame d'air** : non ventilée (R saisi), faiblement ventilée (R saisi ÷ 2) ou fortement ventilée (la lame et les couches extérieures sont exclues, et Rse = Rsi).
4. Lisez les résultats. Survolez ou touchez un nombre souligné en pointillés pour voir sa valeur exacte.

**Mode exercice** : calcul sans Rsi ni Rse, comme au tableau. Les deux résultats restent affichés côte à côte. La comparaison PEB utilise toujours le U avec Rsi et Rse.

## Module 2 : H d'un bâtiment

1. Ajoutez une façade (longueur × hauteur, ou surface directe).
2. Saisissez son U, ou reprenez une paroi du Module 1.
3. Ajoutez les fenêtres (Uw) et les portes (Ud). Leur surface est déduite du mur.
4. Facultatif : indiquez ΔT, ou deux températures, pour obtenir P = H_T × ΔT.

Le U repris du Module 1 est **arrondi à 2 décimales**, comme dans un calcul à la main. Il suit le mode exercice : pour un vrai bâtiment, désactivez ce mode.

## Sauvegarder et imprimer

- Tout est enregistré automatiquement **dans le navigateur de cet appareil**. Effacer les données du navigateur efface aussi les projets.
- **Exporter** crée un fichier JSON du projet ouvert. **Aide > Exporter tous les projets** sauvegarde tout, avec la bibliothèque.
- **Importer** ajoute les projets du fichier, sans remplacer les vôtres.
- **Imprimer / PDF** : choisissez « Enregistrer au format PDF » dans la fenêtre d'impression.

## Modifier les constantes

Ouvrez `index.html` avec un éditeur de texte et cherchez `const CONFIG`. Vous y trouverez Rsi, Rse, les exigences PEB et les matériaux de départ. Écrivez les nombres avec un **point** (`0.24`).

Après une modification, regardez l'onglet **Aide** : les tests automatiques vérifient les deux cas du cours et les messages d'erreur. Si vous changez Rsi, Rse ou une exigence PEB, un test peut échouer, car il vérifie les valeurs d'origine.

## Limites à connaître

- **Exigences PEB à vérifier** dans l'annexe en vigueur de la réglementation PEB wallonne.
- **Valeurs λ indicatives** : la valeur déclarée par le fabricant (fiche technique ou ATG) prime toujours.
- **Calcul sans ponts thermiques**. Les parois vers le sol ou un local non chauffé sont comptées comme si elles donnaient sur l'extérieur.
- **Lame faiblement ventilée** : la division par 2 est une règle simplifiée. L'édition 2017 de la norme NBN EN ISO 6946 utilise une interpolation selon la surface des ouvertures.
- **Couches homogènes seulement** : l'effet d'une ossature en bois ou des fixations n'est pas calculé.
- **Arrondis du mur à bardage** : le cours additionne des R déjà arrondis (5,814 et 6,074). Sans arrondi intermédiaire, on trouve 5,815 et 6,075. Les U sont identiques : 0,17 et 0,16.

Cet outil sert à l'étude. Il ne remplace pas le logiciel PEB officiel.
