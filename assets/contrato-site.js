/* contrato-site.js — GERADO por PROGRAMAS/painel-imoveis/programa/contrato/para-o-site.js a partir de contrato.js,
   modelo-contrato.json, pix-copia-cola.js e da taxa por pessoa do reserva-direta-site.js. Não editar aqui: editar lá e gerar de novo. */
(function () {
  'use strict';
  var MODELO = {"versao":"2026-12-22.2","descricao":"Modelo único do contrato da reserva direta da Notte Stays. Português igual aos .docx oficiais de 24/11/2026; espanhol igual à tradução do contrato de 25/11/2026. Única mudança de conteúdo: cláusula 14.2 (aceite no site). A 15.5 só entra quando vai a tradução.","vazio":"__________","campos":[{"id":"locadora.nome","rotulo":"Locadora: nome ou razão social"},{"id":"locadora.qualificacao","rotulo":"Locadora: qualificação (nacionalidade, estado civil)"},{"id":"locadora.documento","rotulo":"Locadora: CPF ou CNPJ"},{"id":"locadora.endereco","rotulo":"Locadora: endereço"},{"id":"locadora.segundoNome","rotulo":"Segundo proprietário: nome (ou \"nenhum\")"},{"id":"locadora.segundoDocumento","rotulo":"Segundo proprietário: CPF (ou \"não se aplica\")"},{"id":"administrador.documento","rotulo":"Administrador: CPF (vem do computador, nunca publicado)"},{"id":"imovel.predio","rotulo":"Imóvel: prédio (vem do prédio escolhido)"},{"id":"imovel.unidade","rotulo":"Imóvel: unidade"},{"id":"imovel.endereco","rotulo":"Imóvel: endereço (padrão do prédio)"},{"id":"locatario.nome","rotulo":"Locatário: nome"},{"id":"locatario.nacionalidade","rotulo":"Locatário: nacionalidade"},{"id":"locatario.estadoCivil","rotulo":"Locatário: estado civil"},{"id":"locatario.profissao","rotulo":"Locatário: profissão"},{"id":"locatario.documento","rotulo":"Locatário: CPF ou passaporte"},{"id":"locatario.rg","rotulo":"Locatário: RG"},{"id":"locatario.endereco","rotulo":"Locatário: endereço"},{"id":"locatario.whatsapp","rotulo":"Locatário: WhatsApp"},{"id":"locatario.email","rotulo":"Locatário: e-mail"},{"id":"ocupantes.1","rotulo":"Ocupante 1"},{"id":"ocupantes.2","rotulo":"Ocupante 2"},{"id":"ocupantes.3","rotulo":"Ocupante 3"},{"id":"ocupantes.4","rotulo":"Ocupante 4"},{"id":"ocupantes.5","rotulo":"Ocupante 5"},{"id":"periodo.entrada","rotulo":"Data de entrada"},{"id":"periodo.horaEntrada","rotulo":"Hora de entrada","padrao":"15h"},{"id":"periodo.saida","rotulo":"Data de saída"},{"id":"periodo.horaSaida","rotulo":"Hora de saída","padrao":"11h"},{"id":"periodo.noites","rotulo":"Número de noites"},{"id":"valores.diarias","rotulo":"Soma das diárias (R$)"},{"id":"valores.acrescimo","rotulo":"Acréscimo por ocupante adicional (R$)"},{"id":"desconto.direta","rotulo":"Desconto da reserva direta, 10% (sim/não)"},{"id":"desconto.clubePercentual","rotulo":"Desconto do Clube Notte (%)"},{"id":"desconto.valor","rotulo":"Valor do desconto (R$)"},{"id":"valores.total","rotulo":"Valor total (R$)"},{"id":"valores.totalExtenso","rotulo":"Valor total por extenso"},{"id":"pagamento.prazo","rotulo":"Prazo do Pix"},{"id":"pagamento.chavePix","rotulo":"Chave Pix"},{"id":"pagamento.titular","rotulo":"Titular da conta"},{"id":"especial.estadiaMinima","rotulo":"Estadia mínima em data especial","vazio":"se houver __________"},{"id":"especial.outras","rotulo":"Outras condições"},{"id":"assinatura.data","rotulo":"Data da assinatura, por extenso"}],"derivados":[{"id":"locadora.nomeQualificado","de":"locadora.nome + \", \" + locadora.qualificacao"},{"id":"desconto.marcaDireta","de":"\"X\" se desconto.direta, senão espaço"},{"id":"desconto.marcaClube","de":"\"X\" se houver desconto.clubePercentual, senão espaço"},{"id":"desconto.percentualClube","de":"desconto.clubePercentual, ou \"____\""},{"id":"desconto.descricaoEs","de":"descrição do desconto em espanhol, montada a partir de desconto.direta e desconto.clubePercentual"},{"id":"ocupantes.lista","de":"ocupantes preenchidos separados por vírgula (versão em espanhol)"}],"titulo":{"pt":"CONTRATO DE LOCAÇÃO DE IMÓVEL PARA TEMPORADA","es":"CONTRATO DE ALQUILER DE INMUEBLE POR TEMPORADA","en":"SHORT-TERM (VACATION) RENTAL AGREEMENT FOR A PROPERTY"},"subtitulo":{"pt":"Reserva direta","es":"Reserva directa · VERSIÓN EN ESPAÑOL (traducción)","en":"Direct booking · ENGLISH VERSION (translation)"},"avisoTraducao":{"es":"Esta traducción acompaña el contrato en portugués para facilitar su comprensión. En caso de divergencia entre las versiones, prevalece el texto en portugués (cláusula 15.5).","en":"This translation accompanies the contract in Portuguese to make it easier to understand. In case of any discrepancy between the versions, the Portuguese text prevails (clause 15.5)."},"preambulo":{"pt":"Pelo presente instrumento particular, a LOCADORA e o LOCATÁRIO identificados no Quadro-Resumo abaixo, a primeira representada pelo ADMINISTRADOR ali qualificado, celebram o presente Contrato de Locação de Imóvel para Temporada, que se rege pela Lei nº 8.245, de 18 de outubro de 1991, em especial pelos seus artigos 48 a 50, pelo Código Civil e pelas cláusulas seguintes, que as partes aceitam e se obrigam a cumprir.","es":"Por el presente instrumento particular, la ARRENDADORA y el ARRENDATARIO identificados en el Cuadro-Resumen, la primera representada por el ADMINISTRADOR allí calificado, celebran el presente Contrato de Alquiler de Inmueble por Temporada, regido por la Ley brasileña nº 8.245, de 18 de octubre de 1991, en especial por sus artículos 48 a 50, por el Código Civil brasileño y por las cláusulas siguientes, que las partes aceptan y se obligan a cumplir.","en":"By this private instrument, the LESSOR and the LESSEE identified in the Summary Table below, the former represented by the PROPERTY MANAGER identified therein, enter into this Short-Term Rental Agreement, which is governed by Brazilian Law No. 8,245 of October 18, 1991, in particular by its articles 48 to 50, by the Brazilian Civil Code and by the following clauses, which the parties accept and undertake to comply with."},"quadroResumo":{"pt":[{"tipo":"secao","texto":"QUADRO-RESUMO"},{"tipo":"item","texto":"1. LOCADORA"},{"tipo":"nota","texto":"(proprietária ou proprietários do imóvel)"},{"tipo":"linha","texto":"Nome ou razão social {{locadora.nomeQualificado}}"},{"tipo":"linha","texto":"CPF ou CNPJ {{locadora.documento}}"},{"tipo":"linha","texto":"Segundo proprietário, se houver {{locadora.segundoNome}}"},{"tipo":"linha","texto":"CPF {{locadora.segundoDocumento}}"},{"tipo":"linha","texto":"Endereço {{locadora.endereco}}"},{"tipo":"item","texto":"2. ADMINISTRADOR E REPRESENTANTE DA LOCADORA"},{"tipo":"linha","texto":"THIAGO PONTES DE MIRANDA CARVALHO VILELA, brasileiro, solteiro, advogado inscrito na OAB/AL sob o nº 22.792 e corretor de imóveis inscrito no CRECI/AL sob o nº 7.883, CPF nº {{administrador.documento}}, com endereço na Av. Álvaro Otacílio, 3177, Ponta Verde, Maceió/AL, que atua em nome da LOCADORA por procuração."},{"tipo":"item","texto":"3. IMÓVEL"},{"variante":"quadroImovel"},{"tipo":"item","texto":"4. LOCATÁRIO"},{"tipo":"nota","texto":"(hóspede responsável)"},{"tipo":"linha","texto":"Nome {{locatario.nome}}"},{"tipo":"linha","texto":"Nacionalidade {{locatario.nacionalidade}} Estado civil {{locatario.estadoCivil}} Profissão {{locatario.profissao}}"},{"tipo":"linha","texto":"CPF ou passaporte {{locatario.documento}} RG {{locatario.rg}}"},{"tipo":"linha","texto":"Endereço {{locatario.endereco}}"},{"tipo":"linha","texto":"WhatsApp {{locatario.whatsapp}} E-mail {{locatario.email}}"},{"tipo":"item","texto":"5. DEMAIS OCUPANTES"},{"tipo":"nota","texto":"Nome completo, CPF ou documento e idade dos menores"},{"tipo":"linha","texto":"1. {{ocupantes.1}}"},{"tipo":"linha","texto":"2. {{ocupantes.2}}"},{"tipo":"linha","texto":"3. {{ocupantes.3}}"},{"tipo":"linha","texto":"4. {{ocupantes.4}}"},{"tipo":"linha","texto":"5. {{ocupantes.5}}"},{"tipo":"item","texto":"6. PERÍODO"},{"tipo":"linha","texto":"Entrada em {{periodo.entrada}}, a partir das {{periodo.horaEntrada}}"},{"tipo":"linha","texto":"Saída em {{periodo.saida}}, até as {{periodo.horaSaida}}"},{"tipo":"linha","texto":"Total de {{periodo.noites}} noites"},{"tipo":"item","texto":"7. VALORES"},{"tipo":"linha","texto":"Diárias {{periodo.noites}} noites, pelo preço anunciado de cada noite = R$ {{valores.diarias}}","adaptado":"forma usada no contrato de 25/11 (preço muda por noite)","docx":"Diárias ______ noites × R$ __________ = R$ __________"},{"tipo":"linha","texto":"Acréscimo por ocupante adicional R$ {{valores.acrescimo}}"},{"tipo":"linha","texto":"Desconto aplicado ({{desconto.marcaDireta}}) reserva direta, no mínimo 10%   ({{desconto.marcaClube}}) Clube Notte, {{desconto.percentualClube}}% no total, conforme as datas   = R$ {{desconto.valor}}","adaptado":"22/12/2026: o preço do site não passa de 95% do da Booking, então o desconto pode ser maior que 10%","docx":"Desconto aplicado (   ) reserva direta, no mínimo 10%   (   ) Clube Notte, ____%   = R$ __________"},{"tipo":"linha","texto":"VALOR TOTAL R$ {{valores.total}}"},{"tipo":"linha","texto":"(por extenso {{valores.totalExtenso}})"},{"tipo":"item","texto":"8. PAGAMENTO"},{"tipo":"linha","texto":"Pagamento integral e antecipado, por Pix, até {{pagamento.prazo}}"},{"tipo":"linha","texto":"Chave Pix {{pagamento.chavePix}}"},{"tipo":"linha","texto":"Titular da conta {{pagamento.titular}}"},{"tipo":"item","texto":"9. CONDIÇÕES ESPECIAIS"},{"tipo":"linha","texto":"Estadia mínima em data especial, {{especial.estadiaMinima}}"},{"tipo":"linha","texto":"Outras condições, {{especial.outras}}","adaptado":"forma usada no contrato de 25/11","docx":"Outras ______________________________________________"}],"es":[{"tipo":"secao","texto":"CUADRO-RESUMEN"},{"tipo":"item","texto":"1. ARRENDADORA"},{"tipo":"linha","texto":"{{locadora.nomeQualificado}}, CPF o CNPJ {{locadora.documento}}, domiciliada en {{locadora.endereco}}. Segundo propietario, si lo hay, {{locadora.segundoNome}}, CPF {{locadora.segundoDocumento}}.","adaptado":"modelo tirado do contrato de 25/11, que trazia os dados já escritos"},{"tipo":"item","texto":"2. ADMINISTRADOR Y REPRESENTANTE DE LA ARRENDADORA"},{"tipo":"linha","texto":"THIAGO PONTES DE MIRANDA CARVALHO VILELA, brasileño, soltero, abogado inscripto en la OAB/AL bajo el nº 22.792 y corredor inmobiliario inscripto en el CRECI/AL bajo el nº 7.883, CPF {{administrador.documento}}, con domicilio en Av. Álvaro Otacílio, 3177, Ponta Verde, Maceió/AL, que actúa en nombre de la ARRENDADORA por poder."},{"tipo":"item","texto":"3. INMUEBLE"},{"variante":"quadroImovel"},{"tipo":"item","texto":"4. ARRENDATARIO (huésped responsable)"},{"tipo":"linha","texto":"Nombre {{locatario.nome}}. Nacionalidad {{locatario.nacionalidade}}. Estado civil {{locatario.estadoCivil}}. Profesión {{locatario.profissao}}. Pasaporte o documento {{locatario.documento}}. Domicilio {{locatario.endereco}}. WhatsApp {{locatario.whatsapp}}. E-mail {{locatario.email}}."},{"tipo":"item","texto":"5. DEMÁS OCUPANTES"},{"tipo":"linha","texto":"{{ocupantes.lista}}."},{"tipo":"item","texto":"6. PERÍODO"},{"tipo":"linha","texto":"Entrada el {{periodo.entrada}}, a partir de las {{periodo.horaEntrada}}. Salida el {{periodo.saida}}, hasta las {{periodo.horaSaida}}. Total de {{periodo.noites}} noches."},{"tipo":"item","texto":"7. VALORES"},{"tipo":"linha","texto":"{{periodo.noites}} noches, al precio publicado de cada noche, R$ {{valores.diarias}}. Recargo por ocupante adicional R$ {{valores.acrescimo}}. {{desconto.descricaoEs}}, R$ {{desconto.valor}}. VALOR TOTAL R$ {{valores.total}} ({{valores.totalExtenso}})."},{"tipo":"item","texto":"8. PAGO"},{"tipo":"linha","texto":"Pago total y anticipado, por Pix, hasta el {{pagamento.prazo}}. Clave Pix {{pagamento.chavePix}}. Titular de la cuenta {{pagamento.titular}}."},{"tipo":"item","texto":"9. CONDICIONES ESPECIALES"},{"tipo":"linha","texto":"Estadía mínima en fecha especial, {{especial.estadiaMinima}}. Otras condiciones, {{especial.outras}}."}],"en":[{"tipo":"secao","texto":"SUMMARY TABLE"},{"tipo":"item","texto":"1. LESSOR"},{"tipo":"linha","texto":"{{locadora.nomeQualificado}}, CPF or CNPJ {{locadora.documento}}, with address at {{locadora.endereco}}. Second owner, if any, {{locadora.segundoNome}}, CPF {{locadora.segundoDocumento}}.","adaptado":"modelo tirado do contrato de 25/11, que trazia os dados já escritos"},{"tipo":"item","texto":"2. PROPERTY MANAGER AND REPRESENTATIVE OF THE LESSOR"},{"tipo":"linha","texto":"THIAGO PONTES DE MIRANDA CARVALHO VILELA, Brazilian, single, attorney registered with the OAB/AL under No. 22.792 and real estate broker registered with the CRECI/AL under No. 7.883, CPF No. {{administrador.documento}}, with address at Av. Álvaro Otacílio, 3177, Ponta Verde, Maceió/AL, who acts on behalf of the LESSOR under a power of attorney."},{"tipo":"item","texto":"3. PROPERTY"},{"variante":"quadroImovel"},{"tipo":"item","texto":"4. LESSEE (responsible guest)"},{"tipo":"linha","texto":"Name {{locatario.nome}}. Nationality {{locatario.nacionalidade}}. Marital status {{locatario.estadoCivil}}. Occupation {{locatario.profissao}}. CPF or passport {{locatario.documento}}. Address {{locatario.endereco}}. WhatsApp {{locatario.whatsapp}}. E-mail {{locatario.email}}."},{"tipo":"item","texto":"5. OTHER OCCUPANTS"},{"tipo":"linha","texto":"{{ocupantes.lista}}."},{"tipo":"item","texto":"6. PERIOD"},{"tipo":"linha","texto":"Check-in on {{periodo.entrada}}, from {{periodo.horaEntrada}}. Check-out on {{periodo.saida}}, by {{periodo.horaSaida}}. Total of {{periodo.noites}} nights."},{"tipo":"item","texto":"7. AMOUNTS"},{"tipo":"linha","texto":"Nightly rates for {{periodo.noites}} nights, at the advertised price of each night, R$ {{valores.diarias}}. Surcharge for additional occupant R$ {{valores.acrescimo}}. {{desconto.descricaoEs}}, R$ {{desconto.valor}}. TOTAL AMOUNT R$ {{valores.total}} ({{valores.totalExtenso}})."},{"tipo":"item","texto":"8. PAYMENT"},{"tipo":"linha","texto":"Full payment in advance, by Pix, by {{pagamento.prazo}}. Pix key {{pagamento.chavePix}}. Account holder {{pagamento.titular}}."},{"tipo":"item","texto":"9. SPECIAL CONDITIONS"},{"tipo":"linha","texto":"Minimum stay on special dates, {{especial.estadiaMinima}}. Other conditions, {{especial.outras}}."}]},"clausulas":[{"numero":1,"titulo":{"pt":"CLÁUSULA PRIMEIRA – DO OBJETO E DA FINALIDADE","es":"CLÁUSULA PRIMERA – DEL OBJETO Y LA FINALIDAD","en":"CLAUSE ONE – OBJECT AND PURPOSE"},"paragrafos":[{"id":"1.1","tipo":"corpo","pt":"1.1. A LOCADORA dá em locação ao LOCATÁRIO o imóvel descrito no item 3 do Quadro-Resumo, mobiliado e equipado conforme o Anexo I, pelo período do item 6, destinado exclusivamente à residência temporária do LOCATÁRIO e dos ocupantes do item 5, para lazer ou outra finalidade prevista no artigo 48 da Lei nº 8.245/1991.","es":"1.1. La ARRENDADORA da en alquiler al ARRENDATARIO el inmueble descrito en el ítem 3 del Cuadro-Resumen, amueblado y equipado según el Anexo I, por el período del ítem 6, destinado exclusivamente a la residencia temporaria del ARRENDATARIO y de los ocupantes del ítem 5, para ocio u otra finalidad prevista en el artículo 48 de la Ley nº 8.245/1991.","en":"1.1. The LESSOR leases to the LESSEE the property described in item 3 of the Summary Table, furnished and equipped as set out in Annex I, for the period in item 6, intended exclusively as the temporary residence of the LESSEE and of the occupants listed in item 5, for leisure or any other purpose provided for in article 48 of Law No. 8,245/1991."},{"id":"1.2","tipo":"corpo","pt":"1.2. A locação é contratada por prazo não superior a noventa dias, nos termos do artigo 48 da Lei nº 8.245/1991.","es":"1.2. El alquiler se contrata por un plazo no superior a noventa días, en los términos del artículo 48 de la Ley nº 8.245/1991.","en":"1.2. The lease is entered into for a term not exceeding ninety days, pursuant to article 48 of Law No. 8,245/1991."},{"id":"1.3","tipo":"corpo","pt":"1.3. É vedado ao LOCATÁRIO sublocar, ceder ou emprestar o imóvel, no todo ou em parte, bem como utilizá-lo para fim comercial, profissional, festa, evento ou qualquer finalidade diversa da prevista neste contrato.","es":"1.3. Se prohíbe al ARRENDATARIO subalquilar, ceder o prestar el inmueble, total o parcialmente, así como utilizarlo con fin comercial, profesional, fiesta, evento o cualquier finalidad distinta de la prevista en este contrato.","en":"1.3. The LESSEE may not sublet, assign or lend the property, in whole or in part, nor use it for commercial or professional purposes, parties, events or any purpose other than that provided for in this contract."},{"id":"1.4","tipo":"corpo","pt":"1.4. O LOCATÁRIO declara que conheceu previamente as fotos, a descrição e as regras do imóvel divulgadas no site e nos anúncios da Notte Stays, bem como as regras específicas do Anexo II, que integram este contrato.","es":"1.4. El ARRENDATARIO declara que conoció previamente las fotos, la descripción y las reglas del inmueble divulgadas en el sitio web y en los anuncios de Notte Stays, así como las reglas específicas del Anexo II, que integran este contrato.","en":"1.4. The LESSEE declares to have previously seen the photos, the description and the house rules of the property published on the Notte Stays website and listings, as well as the specific rules in Annex II, which form part of this contract."}]},{"numero":2,"titulo":{"pt":"CLÁUSULA SEGUNDA – DA REPRESENTAÇÃO DA LOCADORA","es":"CLÁUSULA SEGUNDA – DE LA REPRESENTACIÓN DE LA ARRENDADORA","en":"CLAUSE TWO – REPRESENTATION OF THE LESSOR"},"paragrafos":[{"id":"2.1","tipo":"corpo","pt":"2.1. A LOCADORA é representada neste contrato pelo ADMINISTRADOR, que tem poderes para contratar, prestar e receber comunicações, receber e conferir os dados dos ocupantes, entregar e receber o acesso ao imóvel, realizar vistorias e tratar de todos os assuntos relativos à locação.","es":"2.1. La ARRENDADORA está representada en este contrato por el ADMINISTRADOR, que tiene poderes para contratar, enviar y recibir comunicaciones, recibir y verificar los datos de los ocupantes, entregar y recibir el acceso al inmueble, realizar inspecciones y tratar todos los asuntos relativos al alquiler.","en":"2.1. The LESSOR is represented in this contract by the PROPERTY MANAGER, who has powers to contract, to send and receive communications, to receive and verify the occupants' data, to hand over and take back access to the property, to carry out inspections and to handle all matters relating to the lease."},{"id":"2.2","tipo":"corpo","pt":"2.2. O ADMINISTRADOR não é parte locadora e não recebe valores da locação. Todo pagamento é feito diretamente na conta indicada no item 8 do Quadro-Resumo, de titularidade da LOCADORA ou por ela indicada, e somente esse pagamento quita as obrigações do LOCATÁRIO.","es":"2.2. El ADMINISTRADOR no es parte arrendadora y no recibe valores del alquiler. Todo pago se hace directamente en la cuenta indicada en el ítem 8 del Cuadro-Resumen, de titularidad de la ARRENDADORA o indicada por ella, y solamente ese pago cancela las obligaciones del ARRENDATARIO.","en":"2.2. The PROPERTY MANAGER is not a lessor party and does not receive any rental amounts. All payments are made directly into the account indicated in item 8 of the Summary Table, held by the LESSOR or designated by the LESSOR, and only such payment discharges the LESSEE's obligations."},{"id":"2.3","tipo":"corpo","pt":"2.3. Sendo mais de um o proprietário identificado no item 1 do Quadro-Resumo, todos figuram como LOCADORA e são solidários entre si, nos termos do artigo 2º da Lei nº 8.245/1991. O pagamento feito na conta de qualquer deles, indicada no item 8, quita integralmente a obrigação do LOCATÁRIO.","es":"2.3. Si hubiera más de un propietario identificado en el ítem 1 del Cuadro-Resumen, todos figuran como ARRENDADORA y son solidarios entre sí, en los términos del artículo 2 de la Ley nº 8.245/1991. El pago hecho en la cuenta de cualquiera de ellos, indicada en el ítem 8, cancela íntegramente la obligación del ARRENDATARIO.","en":"2.3. If more than one owner is identified in item 1 of the Summary Table, all of them act as LESSOR and are jointly and severally liable, pursuant to article 2 of Law No. 8,245/1991. Payment made into the account of any of them indicated in item 8 fully discharges the LESSEE's obligation."}]},{"numero":3,"titulo":{"pt":"CLÁUSULA TERCEIRA – DO PREÇO E DO PAGAMENTO","es":"CLÁUSULA TERCERA – DEL PRECIO Y DEL PAGO","en":"CLAUSE THREE – PRICE AND PAYMENT"},"paragrafos":[{"id":"3.1","tipo":"corpo","pt":"3.1. O LOCATÁRIO pagará o valor total do item 7 do Quadro-Resumo, que inclui as diárias, o acréscimo por ocupante adicional, a limpeza de saída, a roupa de cama e banho e o consumo regular de água e energia elétrica e, onde houver, de internet.","es":"3.1. El ARRENDATARIO pagará el valor total del ítem 7 del Cuadro-Resumen, que incluye las noches, el recargo por ocupante adicional, la limpieza de salida, la ropa de cama y baño y el consumo regular de agua y energía eléctrica y, donde haya, de internet.","en":"3.1. The LESSEE shall pay the total amount in item 7 of the Summary Table, which includes the nightly rates, the surcharge for additional occupants, the check-out cleaning, the bed and bath linen and the regular consumption of water and electricity and, where available, internet."},{"id":"3.2","tipo":"corpo","pt":"3.2. O pagamento é integral e antecipado, por Pix, até a data do item 8, como autoriza o artigo 49 da Lei nº 8.245/1991. A reserva somente se confirma com o crédito do valor na conta indicada. Não havendo pagamento no prazo, a reserva perde o efeito, sem ônus para qualquer das partes.","es":"3.2. El pago es total y anticipado, por Pix, hasta la fecha del ítem 8, como autoriza el artículo 49 de la Ley nº 8.245/1991. La reserva solo se confirma con la acreditación del valor en la cuenta indicada. Si no hay pago en el plazo, la reserva queda sin efecto, sin costo para ninguna de las partes.","en":"3.2. Payment is made in full and in advance, by Pix, by the date in item 8, as permitted by article 49 of Law No. 8,245/1991. The booking is confirmed only when the amount is credited to the indicated account. If payment is not made by the deadline, the booking becomes void, at no cost to either party."},{"id":"3.3","tipo":"corpo","pt":"3.3. O acréscimo por ocupante adicional segue as regras do Anexo II. Até um bebê pode ser acomodado sem custo, fora da contagem de ocupantes, nos imóveis em que o Anexo II o permitir. Crianças contam como ocupantes.","es":"3.3. El recargo por ocupante adicional sigue las reglas del Anexo II. Hasta un bebé puede ser alojado sin costo, fuera del conteo de ocupantes, en los inmuebles en que el Anexo II lo permita. Los niños cuentan como ocupantes.","en":"3.3. The surcharge for additional occupants follows the rules in Annex II. One baby may be accommodated free of charge, without counting as an occupant, in the properties where Annex II allows it. Children count as occupants."},{"id":"3.4","tipo":"corpo","pt":"3.4. O desconto da reserva direta é de, no mínimo, 10% sobre o preço anunciado, com arredondamento de cada diária para o real inteiro. O membro do Clube Notte tem desconto adicional na reserva direta, com percentual que depende das datas da reserva. Esse desconto não se aplica às datas de Réveillon e de Carnaval e não se acumula com outra promoção.","es":"3.4. El descuento de la reserva directa es de, como mínimo, el 10% sobre el precio publicado, con redondeo de cada noche al real entero. El miembro del Club Notte tiene un descuento adicional en la reserva directa, con un porcentaje que depende de las fechas de la reserva. Ese descuento no se aplica a las fechas de Año Nuevo y de Carnaval y no se acumula con otra promoción.","en":"3.4. The direct booking discount is at least 10% off the advertised price, with each nightly rate rounded to the nearest whole real. Members of Clube Notte receive an additional discount on direct bookings, at a percentage that depends on the booking dates. This discount does not apply to New Year's Eve and Carnival dates and cannot be combined with any other promotion.","alterada":"2026-12-22","anterior":{"pt_docx_24_11":"3.4. O desconto da reserva direta é de, no mínimo, 10% sobre o preço anunciado. O membro do Clube Notte tem desconto adicional na reserva direta, com percentual que depende das datas da reserva. Esse desconto não se aplica às datas de Réveillon e de Carnaval e não se acumula com outra promoção."}},{"id":"3.5","tipo":"corpo","pt":"3.5. A presença de ocupante não informado no Quadro-Resumo obriga o LOCATÁRIO ao pagamento do acréscimo correspondente a todas as noites, sem prejuízo do disposto na Cláusula Nona.","es":"3.5. La presencia de un ocupante no informado en el Cuadro-Resumen obliga al ARRENDATARIO al pago del recargo correspondiente a todas las noches, sin perjuicio de lo dispuesto en la Cláusula Novena.","en":"3.5. The presence of an occupant not reported in the Summary Table obliges the LESSEE to pay the corresponding surcharge for all nights, without prejudice to the provisions of Clause Nine."}]},{"numero":4,"titulo":{"pt":"CLÁUSULA QUARTA – DA ENTRADA, DA SAÍDA E DO ACESSO","es":"CLÁUSULA CUARTA – DE LA ENTRADA, LA SALIDA Y EL ACCESO","en":"CLAUSE FOUR – CHECK-IN, CHECK-OUT AND ACCESS"},"paragrafos":[{"id":"4.1","tipo":"corpo","pt":"4.1. A entrada ocorre a partir das 15h do primeiro dia do período e a saída até as 11h do último dia.","es":"4.1. La entrada es a partir de las 15h del primer día del período y la salida hasta las 11h del último día.","en":"4.1. Check-in is from 3 p.m. on the first day of the period and check-out is by 11 a.m. on the last day."},{"id":"4.2","tipo":"corpo","pt":"4.2. A entrada antecipada e a saída após o horário dependem de consulta prévia ao ADMINISTRADOR e da disponibilidade do imóvel. A entrada antecipada somente é liberada depois de concluída a limpeza da estadia anterior.","es":"4.2. La entrada anticipada y la salida después del horario dependen de consulta previa al ADMINISTRADOR y de la disponibilidad del inmueble. La entrada anticipada solo se libera después de concluida la limpieza de la estadía anterior.","en":"4.2. Early check-in and late check-out are subject to prior request to the PROPERTY MANAGER and to the availability of the property. Early check-in is only allowed after the cleaning from the previous stay has been completed."},{"id":"4.3","tipo":"corpo","pt":"4.3. Até três dias antes da entrada, o LOCATÁRIO enviará ao ADMINISTRADOR o nome completo e o CPF, ou o documento de identificação, de todos os ocupantes, para o cadastro exigido pela portaria ou pela recepção do condomínio. A falta desses dados no prazo pode impedir o acesso, sem responsabilidade da LOCADORA.","es":"4.3. Hasta tres días antes de la entrada, el ARRENDATARIO enviará al ADMINISTRADOR el nombre completo y el documento de identificación de todos los ocupantes, para el registro exigido por la portería o la recepción del condominio. La falta de esos datos en el plazo puede impedir el acceso, sin responsabilidad de la ARRENDADORA.","en":"4.3. At least three days before check-in, the LESSEE shall send the PROPERTY MANAGER the full name and the CPF, or identity document, of all occupants, for the registration required by the front desk or reception of the condominium. Failure to provide this information by the deadline may prevent access, without liability on the part of the LESSOR."},{"id":"4.4","tipo":"corpo","pt":"4.4. A forma de acesso de cada imóvel consta do Anexo II. A perda ou a danificação de cartão, chave ou controle será ressarcida pelo LOCATÁRIO pelo custo de reposição.","es":"4.4. La forma de acceso de cada inmueble consta en el Anexo II. La pérdida o el daño de tarjeta, llave o control será resarcido por el ARRENDATARIO por el costo de reposición.","en":"4.4. The means of access to each property is set out in Annex II. The loss of or damage to a card, key or remote control shall be reimbursed by the LESSEE at the replacement cost."},{"id":"4.5","tipo":"corpo","pt":"4.5. Menores de idade somente podem ocupar o imóvel acompanhados dos pais, do responsável legal ou de adulto por eles autorizado.","es":"4.5. Los menores de edad solo pueden ocupar el inmueble acompañados de sus padres, del responsable legal o de un adulto autorizado por ellos.","en":"4.5. Minors may only occupy the property when accompanied by their parents, their legal guardian or an adult authorized by them."}]},{"numero":5,"titulo":{"pt":"CLÁUSULA QUINTA – DA ESTADIA MÍNIMA E DAS DATAS ESPECIAIS","es":"CLÁUSULA QUINTA – DE LA ESTADÍA MÍNIMA Y LAS FECHAS ESPECIALES","en":"CLAUSE FIVE – MINIMUM STAY AND SPECIAL DATES"},"paragrafos":[{"id":"5.1","tipo":"corpo","pt":"5.1. A estadia mínima é de duas noites. Nas datas de Réveillon e de Carnaval prevalecem a estadia mínima e as condições informadas no ato da reserva e registradas no item 9 do Quadro-Resumo.","es":"5.1. La estadía mínima es de dos noches. En las fechas de Año Nuevo y de Carnaval prevalecen la estadía mínima y las condiciones informadas al hacer la reserva y registradas en el ítem 9 del Cuadro-Resumen.","en":"5.1. The minimum stay is two nights. On New Year's Eve and Carnival dates, the minimum stay and the conditions informed at the time of booking and recorded in item 9 of the Summary Table shall prevail."}]},{"numero":6,"titulo":{"pt":"CLÁUSULA SEXTA – DAS OBRIGAÇÕES DA LOCADORA","es":"CLÁUSULA SEXTA – DE LAS OBLIGACIONES DE LA ARRENDADORA","en":"CLAUSE SIX – OBLIGATIONS OF THE LESSOR"},"paragrafos":[{"id":"6.1","tipo":"corpo","pt":"6.1. Cabe à LOCADORA, por si ou pelo ADMINISTRADOR, cumprir as obrigações previstas nas alíneas seguintes.","es":"6.1. Corresponde a la ARRENDADORA, por sí o por el ADMINISTRADOR, cumplir las obligaciones previstas en los incisos siguientes.","en":"6.1. The LESSOR, directly or through the PROPERTY MANAGER, shall perform the obligations set out in the following subparagraphs."},{"id":"6.1.a","tipo":"alinea","pt":"a) entregar o imóvel limpo, com roupa de cama e banho e em estado de servir ao uso a que se destina;","es":"a) entregar el inmueble limpio, con ropa de cama y baño y en condiciones de servir al uso al que se destina;","en":"a) to deliver the property clean, with bed and bath linen, and in a condition fit for its intended use;"},{"id":"6.1.b","tipo":"alinea","pt":"b) garantir, durante a locação, o uso pacífico do imóvel;","es":"b) garantizar, durante el alquiler, el uso pacífico del inmueble;","en":"b) to guarantee the peaceful use of the property during the lease;"},{"id":"6.1.c","tipo":"alinea","pt":"c) informar ao LOCATÁRIO, antes da entrada, as regras do imóvel e do condomínio e as instruções de acesso;","es":"c) informar al ARRENDATARIO, antes de la entrada, las reglas del inmueble y del condominio y las instrucciones de acceso;","en":"c) to inform the LESSEE, before check-in, of the rules of the property and of the condominium and of the access instructions;"},{"id":"6.1.d","tipo":"alinea","pt":"d) responder pelos vícios ou defeitos anteriores à locação;","es":"d) responder por los vicios o defectos anteriores al alquiler;","en":"d) to be liable for defects existing prior to the lease;"},{"id":"6.1.e","tipo":"alinea","pt":"e) manter canal de atendimento pelo WhatsApp do ADMINISTRADOR durante toda a estadia.","es":"e) mantener un canal de atención por el WhatsApp del ADMINISTRADOR durante toda la estadía.","en":"e) to keep a customer service channel available through the PROPERTY MANAGER's WhatsApp throughout the stay."},{"id":"6.2","tipo":"corpo","pt":"6.2. Se, por fato atribuível ao imóvel, faltar serviço essencial que impeça o uso por tempo relevante e o problema não for resolvido em prazo razoável, o LOCATÁRIO terá direito ao abatimento proporcional ou à devolução das noites não usufruídas.","es":"6.2. Si, por un hecho atribuible al inmueble, faltara un servicio esencial que impida el uso por un tiempo relevante y el problema no se resolviera en un plazo razonable, el ARRENDATARIO tendrá derecho a una rebaja proporcional o a la devolución de las noches no disfrutadas.","en":"6.2. If, due to a fact attributable to the property, an essential service is lacking in a way that prevents use for a significant period and the problem is not resolved within a reasonable time, the LESSEE shall be entitled to a proportional reduction or to a refund of the nights not enjoyed."}]},{"numero":7,"titulo":{"pt":"CLÁUSULA SÉTIMA – DAS OBRIGAÇÕES DO LOCATÁRIO","es":"CLÁUSULA SÉPTIMA – DE LAS OBLIGACIONES DEL ARRENDATARIO","en":"CLAUSE SEVEN – OBLIGATIONS OF THE LESSEE"},"paragrafos":[{"id":"7.1","tipo":"corpo","pt":"7.1. O LOCATÁRIO obriga-se, por si e pelos demais ocupantes e visitantes, ao cumprimento das obrigações previstas nas alíneas seguintes.","es":"7.1. El ARRENDATARIO se obliga, por sí y por los demás ocupantes y visitantes, al cumplimiento de las obligaciones previstas en los incisos siguientes.","en":"7.1. The LESSEE undertakes, on its own behalf and on behalf of the other occupants and visitors, to perform the obligations set out in the following subparagraphs."},{"id":"7.1.a","tipo":"alinea","pt":"a) usar o imóvel somente para a finalidade deste contrato, tratando-o com o mesmo cuidado como se fosse seu;","es":"a) usar el inmueble solo para la finalidad de este contrato, cuidándolo como si fuera propio;","en":"a) to use the property solely for the purpose of this contract, treating it with the same care as if it were their own;"},{"id":"7.1.b","tipo":"alinea","pt":"b) respeitar a convenção e o regimento interno do condomínio, respondendo pelas multas condominiais causadas pela sua conduta ou pela dos ocupantes e visitantes;","es":"b) respetar el reglamento del condominio, respondiendo por las multas condominiales causadas por su conducta o por la de los ocupantes y visitantes;","en":"b) to comply with the bylaws and internal rules of the condominium, being liable for condominium fines caused by their conduct or that of the occupants and visitors;"},{"id":"7.1.c","tipo":"alinea","pt":"c) não ultrapassar a capacidade máxima do item 3 do Quadro-Resumo nem permitir o pernoite de pessoa não informada;","es":"c) no superar la capacidad máxima del ítem 3 del Cuadro-Resumen ni permitir que pernocte una persona no informada;","en":"c) not to exceed the maximum capacity in item 3 of the Summary Table nor allow any unreported person to stay overnight;"},{"id":"7.1.d","tipo":"alinea","pt":"d) não promover festa, evento ou reunião que perturbe o sossego e guardar silêncio das 22h às 7h;","es":"d) no promover fiesta, evento o reunión que perturbe la tranquilidad y guardar silencio de las 22h a las 7h;","en":"d) not to hold parties, events or gatherings that disturb the peace, and to keep quiet from 10 p.m. to 7 a.m.;"},{"id":"7.1.e","tipo":"alinea","pt":"e) não fumar no interior do imóvel, observadas as regras do Anexo II;","es":"e) no fumar en el interior del inmueble, observadas las reglas del Anexo II;","en":"e) not to smoke inside the property, subject to the rules in Annex II;"},{"id":"7.1.f","tipo":"alinea","pt":"f) não levar animais ao imóvel;","es":"f) no llevar animales al inmueble;","en":"f) not to bring animals into the property;"},{"id":"7.1.g","tipo":"alinea","pt":"g) comunicar imediatamente ao ADMINISTRADOR qualquer dano ou defeito surgido no imóvel;","es":"g) comunicar inmediatamente al ADMINISTRADOR cualquier daño o defecto surgido en el inmueble;","en":"g) to immediately inform the PROPERTY MANAGER of any damage or defect arising in the property;"},{"id":"7.1.h","tipo":"alinea","pt":"h) reparar ou indenizar os danos causados ao imóvel, aos móveis e aos utensílios por si, pelos ocupantes ou pelos visitantes;","es":"h) reparar o indemnizar los daños causados al inmueble, a los muebles y a los utensilios por sí, por los ocupantes o por los visitantes;","en":"h) to repair or compensate for any damage caused to the property, furniture and utensils by the LESSEE, the occupants or the visitors;"},{"id":"7.1.i","tipo":"alinea","pt":"i) não modificar o imóvel nem retirar dele móveis, utensílios ou enxoval;","es":"i) no modificar el inmueble ni retirar de él muebles, utensilios o ropa de cama y baño;","en":"i) not to alter the property nor remove from it any furniture, utensils or linen;"},{"id":"7.1.j","tipo":"alinea","pt":"j) cumprir as regras específicas do Anexo II;","es":"j) cumplir las reglas específicas del Anexo II;","en":"j) to comply with the specific rules in Annex II;"},{"id":"7.1.k","tipo":"alinea","pt":"k) restituir o imóvel no dia e no horário de saída, no estado em que o recebeu, ressalvado o desgaste decorrente do uso normal, e devolver cartões, chaves e controles;","es":"k) restituir el inmueble el día y en el horario de salida, en el estado en que lo recibió, salvo el desgaste derivado del uso normal, y devolver tarjetas, llaves y controles;","en":"k) to return the property on the check-out day and time, in the condition in which it was received, except for wear and tear resulting from normal use, and to return cards, keys and remote controls;"},{"id":"7.1.l","tipo":"alinea","pt":"l) não utilizar o imóvel para fim ilícito.","es":"l) no utilizar el inmueble para un fin ilícito.","en":"l) not to use the property for any unlawful purpose."}]},{"numero":8,"titulo":{"pt":"CLÁUSULA OITAVA – DA VISTORIA, DOS DANOS E DA LIMPEZA EXTRA","es":"CLÁUSULA OCTAVA – DE LA INSPECCIÓN, LOS DAÑOS Y LA LIMPIEZA EXTRA","en":"CLAUSE EIGHT – INSPECTION, DAMAGE AND EXTRA CLEANING"},"paragrafos":[{"id":"8.1","tipo":"corpo","pt":"8.1. O imóvel é entregue nas condições descritas no Anexo I. O LOCATÁRIO poderá comunicar ao ADMINISTRADOR, com fotos, qualquer divergência encontrada em até doze horas após a entrada. Sem comunicação nesse prazo, presume-se que recebeu o imóvel nas condições do Anexo I.","es":"8.1. El inmueble se entrega en las condiciones descritas en el Anexo I. El ARRENDATARIO podrá comunicar al ADMINISTRADOR, con fotos, cualquier divergencia encontrada hasta doce horas después de la entrada. Sin comunicación en ese plazo, se presume que recibió el inmueble en las condiciones del Anexo I.","en":"8.1. The property is delivered in the condition described in Annex I. The LESSEE may notify the PROPERTY MANAGER, with photos, of any discrepancy found within twelve hours after check-in. If no notice is given within this period, the LESSEE is presumed to have received the property in the condition set out in Annex I."},{"id":"8.2","tipo":"corpo","pt":"8.2. Após a saída, o ADMINISTRADOR ou a equipe de limpeza fará a vistoria em até vinte e quatro horas. Constatado dano, o LOCATÁRIO será comunicado com fotos e com o orçamento ou o recibo do reparo ou da reposição, e pagará o valor em até cinco dias, por Pix, na conta indicada. O desgaste decorrente do uso normal não é cobrado.","es":"8.2. Después de la salida, el ADMINISTRADOR o el equipo de limpieza hará la inspección en hasta veinticuatro horas. Constatado un daño, el ARRENDATARIO será informado con fotos y con el presupuesto o el recibo de la reparación o reposición, y pagará el valor en hasta cinco días, por Pix, en la cuenta indicada. El desgaste derivado del uso normal no se cobra.","en":"8.2. After check-out, the PROPERTY MANAGER or the cleaning team will inspect the property within twenty-four hours. If damage is found, the LESSEE will be notified with photos and with the quote or receipt for the repair or replacement, and shall pay the amount within five days, by Pix, into the indicated account. Wear and tear resulting from normal use is not charged."},{"id":"8.3","tipo":"corpo","pt":"8.3. Sujeira excessiva que exija limpeza além da habitual será cobrada pelo custo da limpeza extra, de R$ 160,00 nos imóveis do New Time e de R$ 140,00 nos Studios do Loft Residence. No ILOA Residence, a limpeza extra é cobrada pelo valor efetivamente pago à equipe local, mediante recibo.","es":"8.3. La suciedad excesiva que exija una limpieza mayor que la habitual será cobrada por el costo de la limpieza extra, de R$ 160,00 en los inmuebles del New Time y de R$ 140,00 en los Studios del Loft Residence. En el ILOA Residence, la limpieza extra se cobra por el valor efectivamente pagado al equipo local, mediante recibo.","en":"8.3. Excessive dirt requiring more than the usual cleaning will be charged at the cost of the extra cleaning, of R$ 160,00 for the New Time properties and R$ 140,00 for the Loft Residence Studios. At ILOA Residence, extra cleaning is charged at the amount actually paid to the local team, upon presentation of a receipt."}]},{"numero":9,"titulo":{"pt":"CLÁUSULA NONA – DAS INFRAÇÕES E DA CLÁUSULA PENAL","es":"CLÁUSULA NOVENA – DE LAS INFRACCIONES Y LA CLÁUSULA PENAL","en":"CLAUSE NINE – INFRINGEMENTS AND PENALTY CLAUSE"},"paragrafos":[{"id":"9.1","tipo":"corpo","pt":"9.1. Consideram-se infrações graves as condutas descritas nas alíneas seguintes.","es":"9.1. Se consideran infracciones graves las conductas descritas en los incisos siguientes.","en":"9.1. The conduct described in the following subparagraphs constitutes a serious infringement."},{"id":"9.1.a","tipo":"alinea","pt":"a) ocupação acima da capacidade máxima ou por pessoa não informada;","es":"a) ocupación por encima de la capacidad máxima o por persona no informada;","en":"a) occupancy above the maximum capacity or by an unreported person;"},{"id":"9.1.b","tipo":"alinea","pt":"b) festa, evento ou perturbação do sossego que persista após aviso do ADMINISTRADOR, da portaria ou da administração do condomínio;","es":"b) fiesta, evento o perturbación de la tranquilidad que persista después del aviso del ADMINISTRADOR, de la portería o de la administración del condominio;","en":"b) parties, events or disturbance of the peace that continue after a warning from the PROPERTY MANAGER, the front desk or the condominium management;"},{"id":"9.1.c","tipo":"alinea","pt":"c) fumar em local proibido pelo contrato ou pelo condomínio;","es":"c) fumar en un lugar prohibido por el contrato o por el condominio;","en":"c) smoking in a place where it is prohibited by the contract or by the condominium;"},{"id":"9.1.d","tipo":"alinea","pt":"d) presença de animal no imóvel;","es":"d) presencia de un animal en el inmueble;","en":"d) presence of an animal in the property;"},{"id":"9.1.e","tipo":"alinea","pt":"e) sublocação, cessão ou uso para finalidade diversa da contratada;","es":"e) subalquiler, cesión o uso para una finalidad distinta de la contratada;","en":"e) subletting, assignment or use for a purpose other than that contracted;"},{"id":"9.1.f","tipo":"alinea","pt":"f) uso do imóvel para fim ilícito.","es":"f) uso del inmueble para un fin ilícito.","en":"f) use of the property for an unlawful purpose."},{"id":"9.2","tipo":"corpo","pt":"9.2. Cada infração grave sujeita o LOCATÁRIO a multa compensatória equivalente ao valor de uma diária média da reserva, obtida pela divisão do valor total pelo número de noites. A multa é devida independentemente de prova de prejuízo, na forma do artigo 416 do Código Civil.","es":"9.2. Cada infracción grave sujeta al ARRENDATARIO a una multa compensatoria equivalente al valor de una noche promedio de la reserva, obtenida dividiendo el valor total por el número de noches. La multa es debida independientemente de la prueba del perjuicio, en la forma del artículo 416 del Código Civil brasileño.","en":"9.2. Each serious infringement subjects the LESSEE to a compensatory fine equal to one average nightly rate of the booking, obtained by dividing the total amount by the number of nights. The fine is due regardless of proof of loss, pursuant to article 416 of the Brazilian Civil Code."},{"id":"9.3","tipo":"corpo","pt":"9.3. A multa não exclui a cobrança do acréscimo por ocupante adicional, das multas condominiais, da limpeza extra e dos danos materiais. Para os danos materiais, a multa vale como mínimo da indenização, cabendo à LOCADORA provar o prejuízo que a exceder, como admite o parágrafo único do artigo 416 do Código Civil.","es":"9.3. La multa no excluye el cobro del recargo por ocupante adicional, de las multas condominiales, de la limpieza extra y de los daños materiales. Para los daños materiales, la multa vale como mínimo de la indemnización, correspondiendo a la ARRENDADORA probar el perjuicio que la supere, como admite el párrafo único del artículo 416 del Código Civil brasileño.","en":"9.3. The fine does not preclude charging the surcharge for additional occupants, condominium fines, extra cleaning and material damage. For material damage, the fine serves as the minimum compensation, and the LESSOR may prove any loss exceeding it, as permitted by the sole paragraph of article 416 of the Brazilian Civil Code."},{"id":"9.4","tipo":"corpo","pt":"9.4. A soma das multas desta cláusula não excederá o valor total da reserva, em observância ao artigo 412 do Código Civil.","es":"9.4. La suma de las multas de esta cláusula no excederá el valor total de la reserva, en observancia del artículo 412 del Código Civil brasileño.","en":"9.4. The total of the fines under this clause shall not exceed the total amount of the booking, in compliance with article 412 of the Brazilian Civil Code."},{"id":"9.5","tipo":"corpo","pt":"9.5. A infração grave que comprometa a segurança, o sossego ou a integridade do imóvel e que não cesse após o aviso autoriza a LOCADORA a considerar o contrato rescindido e a exigir a desocupação. Nesse caso, será devolvido ao LOCATÁRIO o valor das noites não usufruídas, deduzidos a multa, os danos e os demais valores devidos. Não havendo desocupação voluntária, a LOCADORA adotará as medidas judiciais cabíveis.","es":"9.5. La infracción grave que comprometa la seguridad, la tranquilidad o la integridad del inmueble y que no cese después del aviso autoriza a la ARRENDADORA a considerar rescindido el contrato y a exigir la desocupación. En ese caso, se devolverá al ARRENDATARIO el valor de las noches no disfrutadas, deducidos la multa, los daños y los demás valores debidos. Si no hay desocupación voluntaria, la ARRENDADORA adoptará las medidas judiciales que correspondan.","en":"9.5. A serious infringement that compromises the safety, the peace or the integrity of the property and that does not cease after a warning entitles the LESSOR to deem the contract terminated and to demand that the property be vacated. In that case, the LESSEE will be refunded the amount for the nights not enjoyed, less the fine, the damage and any other amounts owed. If the property is not vacated voluntarily, the LESSOR will take the appropriate legal action."}]},{"numero":10,"titulo":{"pt":"CLÁUSULA DÉCIMA – DA DESISTÊNCIA E DO CANCELAMENTO","es":"CLÁUSULA DÉCIMA – DEL DESISTIMIENTO Y LA CANCELACIÓN","en":"CLAUSE TEN – WITHDRAWAL AND CANCELLATION"},"paragrafos":[{"id":"10.1","tipo":"corpo","pt":"10.1. O LOCATÁRIO pode desistir da reserva até catorze dias antes da data de entrada, com devolução integral do valor pago, por Pix, em até cinco dias úteis.","es":"10.1. El ARRENDATARIO puede desistir de la reserva hasta catorce días antes de la fecha de entrada, con devolución total del valor pagado, por Pix, en hasta cinco días hábiles.","en":"10.1. The LESSEE may withdraw from the booking up to fourteen days before the check-in date, with a full refund of the amount paid, by Pix, within five business days."},{"id":"10.2","tipo":"corpo","pt":"10.2. A desistência a menos de catorze dias da data de entrada, o não comparecimento e a saída antes do fim do período não dão direito a devolução.","es":"10.2. El desistimiento a menos de catorce días de la fecha de entrada, la no presentación y la salida antes del fin del período no dan derecho a devolución.","en":"10.2. Withdrawal less than fourteen days before the check-in date, failure to show up and departure before the end of the period do not give rise to any refund."},{"id":"10.3","tipo":"corpo","pt":"10.3. A alteração de datas pode ser pedida até catorze dias antes da entrada e depende da disponibilidade do imóvel, ajustando-se a diferença de preço, se houver.","es":"10.3. El cambio de fechas puede pedirse hasta catorce días antes de la entrada y depende de la disponibilidad del inmueble, ajustándose la diferencia de precio, si la hubiera.","en":"10.3. A change of dates may be requested up to fourteen days before check-in and is subject to the availability of the property, with any price difference being adjusted."},{"id":"10.4","tipo":"corpo","pt":"10.4. Se a LOCADORA não puder entregar o imóvel por motivo que não seja imputável ao LOCATÁRIO, inclusive caso fortuito ou força maior, devolverá integralmente o valor pago em até dois dias úteis. Com a concordância do LOCATÁRIO, poderá oferecer outro imóvel equivalente da Notte Stays.","es":"10.4. Si la ARRENDADORA no pudiera entregar el inmueble por un motivo no imputable al ARRENDATARIO, incluso caso fortuito o fuerza mayor, devolverá íntegramente el valor pagado en hasta dos días hábiles. Con la conformidad del ARRENDATARIO, podrá ofrecer otro inmueble equivalente de Notte Stays.","en":"10.4. If the LESSOR is unable to deliver the property for a reason not attributable to the LESSEE, including acts of God or force majeure, the LESSOR shall refund the full amount paid within two business days. With the LESSEE's consent, the LESSOR may offer another equivalent Notte Stays property."},{"id":"10.5","tipo":"corpo","nova":"2026-12-22","foraDoDocx":true,"pt":"10.5. Na contratação feita pelo site da Notte Stays, o LOCATÁRIO pode desistir em até sete dias contados do aceite deste contrato, desde que antes da data e do horário de entrada, com devolução integral do valor pago, por Pix, em até cinco dias úteis. Nesse prazo, esta regra prevalece sobre o item 10.2.","es":"10.5. En la contratación hecha en el sitio web de Notte Stays, el ARRENDATARIO puede desistir en hasta siete días contados desde la aceptación de este contrato, siempre que sea antes de la fecha y el horario de entrada, con devolución total del valor pagado, por Pix, en hasta cinco días hábiles. En ese plazo, esta regla prevalece sobre el ítem 10.2.","en":"10.5. For bookings made on the Notte Stays website, the LESSEE may withdraw within seven days of accepting this contract, provided that this is before the check-in date and time, with a full refund of the amount paid, by Pix, within five business days. Within this period, this rule prevails over item 10.2."}]},{"numero":11,"titulo":{"pt":"CLÁUSULA DÉCIMA PRIMEIRA – DA PERMANÊNCIA APÓS O PRAZO","es":"CLÁUSULA UNDÉCIMA – DE LA PERMANENCIA DESPUÉS DEL PLAZO","en":"CLAUSE ELEVEN – STAYING BEYOND THE TERM"},"paragrafos":[{"id":"11.1","tipo":"corpo","pt":"11.1. A permanência no imóvel após o horário de saída, sem autorização do ADMINISTRADOR, obriga o LOCATÁRIO ao pagamento de cada noite ou fração excedente pelo valor da diária anunciada para a data, e não caracteriza prorrogação da locação.","es":"11.1. La permanencia en el inmueble después del horario de salida, sin autorización del ADMINISTRADOR, obliga al ARRENDATARIO al pago de cada noche o fracción excedente por el valor de la noche publicada para la fecha, y no constituye prórroga del alquiler.","en":"11.1. Remaining in the property after the check-out time, without authorization from the PROPERTY MANAGER, obliges the LESSEE to pay for each additional night or fraction thereof at the nightly rate advertised for that date, and does not constitute an extension of the lease."},{"id":"11.2","tipo":"corpo","pt":"11.2. Desde já, a LOCADORA manifesta oposição à permanência do LOCATÁRIO após o término do período, para os fins do artigo 50 da Lei nº 8.245/1991, e poderá propor ação de despejo com pedido de liminar, na forma do artigo 59, § 1º, inciso III, da mesma lei.","es":"11.2. Desde ya, la ARRENDADORA manifiesta su oposición a la permanencia del ARRENDATARIO después del término del período, a los fines del artículo 50 de la Ley nº 8.245/1991, y podrá promover acción de desalojo con pedido de medida cautelar, en la forma del artículo 59, § 1º, inciso III, de la misma ley.","en":"11.2. The LESSOR hereby expresses its objection to the LESSEE remaining in the property after the end of the period, for the purposes of article 50 of Law No. 8,245/1991, and may file an eviction action with a request for a preliminary injunction, pursuant to article 59, § 1, item III, of the same law."}]},{"numero":12,"titulo":{"pt":"CLÁUSULA DÉCIMA SEGUNDA – DA RESPONSABILIDADE","es":"CLÁUSULA DUODÉCIMA – DE LA RESPONSABILIDAD","en":"CLAUSE TWELVE – LIABILITY"},"paragrafos":[{"id":"12.1","tipo":"corpo","pt":"12.1. A LOCADORA não responde por objetos de valor deixados no imóvel ou nas áreas comuns, salvo culpa comprovada.","es":"12.1. La ARRENDADORA no responde por objetos de valor dejados en el inmueble o en las áreas comunes, salvo culpa comprobada.","en":"12.1. The LESSOR is not liable for valuables left in the property or in the common areas, except in the case of proven fault."},{"id":"12.2","tipo":"corpo","pt":"12.2. As áreas comuns e os serviços do condomínio, como piscina, academia, sauna, spa e lavanderia, são administrados pelo condomínio e estão sujeitos às regras, aos horários e às tarifas que ele fixar.","es":"12.2. Las áreas comunes y los servicios del condominio, como piscina, gimnasio, sauna, spa y lavandería, son administrados por el condominio y están sujetos a las reglas, los horarios y las tarifas que este fije.","en":"12.2. The common areas and services of the condominium, such as the swimming pool, gym, sauna, spa and laundry, are managed by the condominium and are subject to the rules, opening hours and fees it sets."},{"id":"12.3","tipo":"corpo","pt":"12.3. A LOCADORA não responde pela interrupção de serviços públicos ou do condomínio que não esteja sob o seu controle, ressalvado o disposto no item 6.2.","es":"12.3. La ARRENDADORA no responde por la interrupción de servicios públicos o del condominio que no esté bajo su control, salvo lo dispuesto en el ítem 6.2.","en":"12.3. The LESSOR is not liable for interruptions of public or condominium services that are beyond its control, without prejudice to the provisions of item 6.2."}]},{"numero":13,"titulo":{"pt":"CLÁUSULA DÉCIMA TERCEIRA – DA PROTEÇÃO DE DADOS PESSOAIS","es":"CLÁUSULA DECIMOTERCERA – DE LA PROTECCIÓN DE DATOS PERSONALES","en":"CLAUSE THIRTEEN – PERSONAL DATA PROTECTION"},"paragrafos":[{"id":"13.1","tipo":"corpo","pt":"13.1. Os dados pessoais do LOCATÁRIO e dos ocupantes são tratados para a execução deste contrato e dos procedimentos que o antecedem, nos termos do artigo 7º, inciso V, da Lei nº 13.709/2018, e para atender às exigências de cadastro e de segurança do condomínio, com base no legítimo interesse previsto no inciso IX do mesmo artigo.","es":"13.1. Los datos personales del ARRENDATARIO y de los ocupantes se tratan para la ejecución de este contrato y de los procedimientos que lo anteceden, en los términos del artículo 7, inciso V, de la Ley brasileña nº 13.709/2018, y para atender las exigencias de registro y de seguridad del condominio, con base en el interés legítimo previsto en el inciso IX del mismo artículo.","en":"13.1. The personal data of the LESSEE and of the occupants are processed for the performance of this contract and of the preliminary procedures related to it, pursuant to article 7, item V, of Law No. 13,709/2018 (LGPD), and to meet the registration and security requirements of the condominium, on the basis of the legitimate interest provided for in item IX of the same article."},{"id":"13.2","tipo":"corpo","pt":"13.2. Os dados são compartilhados somente com a portaria, a recepção ou a administração do condomínio e com a plataforma de assinatura eletrônica, na medida necessária a essas finalidades, e são conservados pelo tempo necessário ao cumprimento do contrato e à defesa de direitos.","es":"13.2. Los datos se comparten solo con la portería, la recepción o la administración del condominio y con la plataforma de firma electrónica, en la medida necesaria para esas finalidades, y se conservan por el tiempo necesario para el cumplimiento del contrato y la defensa de derechos.","en":"13.2. The data are shared only with the front desk, reception or management of the condominium and with the electronic signature platform, to the extent necessary for these purposes, and are retained for as long as necessary for the performance of the contract and the defense of rights."},{"id":"13.3","tipo":"corpo","pt":"13.3. O titular pode exercer, a qualquer tempo, os direitos previstos no artigo 18 da Lei nº 13.709/2018, por mensagem ao ADMINISTRADOR.","es":"13.3. El titular puede ejercer, en cualquier momento, los derechos previstos en el artículo 18 de la Ley nº 13.709/2018, por mensaje al ADMINISTRADOR.","en":"13.3. The data subject may exercise, at any time, the rights provided for in article 18 of Law No. 13,709/2018 (LGPD), by sending a message to the PROPERTY MANAGER."},{"id":"13.4","tipo":"corpo","pt":"13.4. AUTORIZAÇÃO OPCIONAL. (   ) Autorizo receber pelo WhatsApp as novidades e as ofertas da Notte Stays e participar do Clube Notte. Sei que esta autorização não é condição para a locação e que posso revogá-la a qualquer tempo por simples mensagem.","es":"13.4. AUTORIZACIÓN OPCIONAL. (   ) Autorizo recibir por WhatsApp las novedades y las ofertas de Notte Stays y participar del Club Notte. Sé que esta autorización no es condición para el alquiler y que puedo revocarla en cualquier momento con un simple mensaje.","en":"13.4. OPTIONAL AUTHORIZATION. (   ) I authorize receiving news and offers from Notte Stays via WhatsApp and joining Clube Notte. I understand that this authorization is not a condition for the lease and that I may revoke it at any time by simply sending a message."}]},{"numero":14,"titulo":{"pt":"CLÁUSULA DÉCIMA QUARTA – DAS COMUNICAÇÕES E DA ASSINATURA ELETRÔNICA","es":"CLÁUSULA DECIMOCUARTA – DE LAS COMUNICACIONES Y LA FIRMA ELECTRÓNICA","en":"CLAUSE FOURTEEN – COMMUNICATIONS AND ELECTRONIC SIGNATURE"},"paragrafos":[{"id":"14.1","tipo":"corpo","pt":"14.1. As comunicações entre as partes serão feitas pelo WhatsApp e pelo e-mail informados no Quadro-Resumo e pelo WhatsApp do ADMINISTRADOR.","es":"14.1. Las comunicaciones entre las partes se harán por el WhatsApp y por el e-mail informados en el Cuadro-Resumen y por el WhatsApp del ADMINISTRADOR.","en":"14.1. Communications between the parties shall be made through the WhatsApp number and the e-mail address provided in the Summary Table and through the PROPERTY MANAGER's WhatsApp."},{"id":"14.2","tipo":"corpo","pt":"14.2. As partes admitem como válida a contratação por meio eletrônico, inclusive pela assinatura gov.br, por plataforma de assinatura eletrônica ou pelo aceite expresso do LOCATÁRIO, feito no site da Notte Stays (marcação de \"li e aceito\" confirmada por código enviado ao e-mail informado no Quadro-Resumo, com registro de data, hora, endereço IP e da impressão digital do texto aceito) ou enviado pelo WhatsApp ou pelo e-mail informados no Quadro-Resumo, em mensagem na qual declare que leu e aceita este contrato, nos termos do artigo 10, § 2º, da Medida Provisória nº 2.200-2/2001.","es":"14.2. Las partes admiten como válida la contratación por medio electrónico, incluso por firma gov.br, por plataforma de firma electrónica o por la aceptación expresa del ARRENDATARIO, hecha en el sitio web de Notte Stays (marcación de \"leí y acepto\" confirmada por código enviado al e-mail informado en el Cuadro-Resumen, con registro de fecha, hora, dirección IP y de la huella digital del texto aceptado) o enviada por el WhatsApp o por el e-mail informados en el Cuadro-Resumen, en un mensaje en el que declare que leyó y acepta este contrato, en los términos del artículo 10, § 2º, de la Medida Provisória brasileña nº 2.200-2/2001.","alterada":"2026-11-25","anterior":{"pt_docx_24_11":"14.2. As partes admitem como válida a assinatura deste contrato por meio eletrônico, inclusive pela assinatura gov.br ou por plataforma de assinatura eletrônica, nos termos do artigo 10, § 2º, da Medida Provisória nº 2.200-2/2001.","pt_aprovada_25_11":"14.2. As partes admitem como válida a contratação por meio eletrônico, inclusive pela assinatura gov.br, por plataforma de assinatura eletrônica ou pelo aceite expresso do LOCATÁRIO, enviado pelo WhatsApp ou pelo e-mail informados no Quadro-Resumo, em mensagem na qual declare que leu e aceita este contrato, nos termos do artigo 10, § 2º, da Medida Provisória nº 2.200-2/2001.","es_aprovada_25_11":"14.2. Las partes admiten como válida la contratación por medio electrónico, incluso por firma gov.br, por plataforma de firma electrónica o por la aceptación expresa del ARRENDATARIO, enviada por el WhatsApp o por el e-mail informados en el Cuadro-Resumen, en un mensaje en el que declare que leyó y acepta este contrato, en los términos del artículo 10, § 2º, de la Medida Provisória brasileña nº 2.200-2/2001."},"en":"14.2. The parties accept as valid the execution of this contract by electronic means, including by gov.br signature, by an electronic signature platform or by the express acceptance of the LESSEE, given on the Notte Stays website (ticking \"I have read and accept\", confirmed by a code sent to the e-mail address provided in the Summary Table, with a record of the date, time, IP address and digital fingerprint of the accepted text) or sent through the WhatsApp number or e-mail address provided in the Summary Table, in a message declaring that the LESSEE has read and accepts this contract, pursuant to article 10, § 2, of Provisional Measure No. 2,200-2/2001."}]},{"numero":15,"titulo":{"pt":"CLÁUSULA DÉCIMA QUINTA – DAS DISPOSIÇÕES GERAIS","es":"CLÁUSULA DECIMOQUINTA – DE LAS DISPOSICIONES GENERALES","en":"CLAUSE FIFTEEN – GENERAL PROVISIONS"},"paragrafos":[{"id":"15.1","tipo":"corpo","pt":"15.1. A tolerância de uma parte quanto ao descumprimento de obrigação pela outra não importa novação nem renúncia ao direito de exigi-la.","es":"15.1. La tolerancia de una parte respecto del incumplimiento de una obligación por la otra no importa novación ni renuncia al derecho de exigirla.","en":"15.1. Tolerance by one party of the other party's failure to perform an obligation shall not constitute novation or a waiver of the right to demand its performance."},{"id":"15.2","tipo":"corpo","pt":"15.2. Os Anexos I e II integram este contrato.","es":"15.2. Los Anexos I y II integran este contrato.","en":"15.2. Annexes I and II form part of this contract."},{"id":"15.3","tipo":"corpo","pt":"15.3. A nulidade de uma cláusula não prejudica as demais.","es":"15.3. La nulidad de una cláusula no perjudica a las demás.","en":"15.3. The invalidity of one clause shall not affect the others."},{"id":"15.4","tipo":"corpo","pt":"15.4. As partes obrigam-se a guardar, na conclusão e na execução deste contrato, os princípios de probidade e boa-fé, conforme o artigo 422 do Código Civil.","es":"15.4. Las partes se obligan a observar, en la celebración y en la ejecución de este contrato, los principios de probidad y buena fe, conforme el artículo 422 del Código Civil brasileño.","en":"15.4. The parties undertake to observe, in the formation and performance of this contract, the principles of probity and good faith, in accordance with article 422 of the Brazilian Civil Code."},{"id":"15.5","tipo":"corpo","pt":"15.5. Este contrato é acompanhado de tradução para o espanhol, feita para facilitar a compreensão do LOCATÁRIO. Em caso de divergência entre as versões, prevalece o texto em português.","es":"15.5. Este contrato va acompañado de una traducción al español, hecha para facilitar la comprensión del ARRENDATARIO. En caso de divergencia entre las versiones, prevalece el texto en portugués.","somenteComTraducao":true,"nova":"2026-11-25","en":"15.5. This contract is accompanied by a translation into English, made to facilitate the LESSEE's understanding. In case of any discrepancy between the versions, the Portuguese text prevails.","ptEn":"15.5. Este contrato é acompanhado de tradução para o inglês, feita para facilitar a compreensão do LOCATÁRIO. Em caso de divergência entre as versões, prevalece o texto em português."}]},{"numero":16,"titulo":{"pt":"CLÁUSULA DÉCIMA SEXTA – DO FORO","es":"CLÁUSULA DECIMOSEXTA – DE LA JURISDICCIÓN","en":"CLAUSE SIXTEEN – JURISDICTION"},"paragrafos":[{"id":"16.1","tipo":"corpo","pt":"16.1. Fica eleito o foro da Comarca de Maceió/AL para dirimir as questões oriundas deste contrato, com fundamento no artigo 58, inciso II, da Lei nº 8.245/1991.","es":"16.1. Se elige la jurisdicción de la Comarca de Maceió/AL, Brasil, para resolver las cuestiones derivadas de este contrato, con fundamento en el artículo 58, inciso II, de la Ley nº 8.245/1991.","en":"16.1. The courts of the judicial district of Maceió/AL, Brazil, are chosen to settle any matters arising from this contract, on the basis of article 58, item II, of Law No. 8,245/1991."}]}],"fecho":{"pt":[{"tipo":"corpo","texto":"E, por estarem de acordo, as partes assinam o presente contrato."},{"tipo":"local","texto":"Maceió, {{assinatura.data}}."},{"tipo":"traco","texto":"_________________________________________"},{"tipo":"assin","texto":"LOCADORA"},{"tipo":"assin","texto":"representada por THIAGO PONTES DE MIRANDA CARVALHO VILELA"},{"tipo":"assin","texto":"OAB/AL nº 22.792 · CRECI/AL nº 7.883"},{"tipo":"traco","texto":"_________________________________________"},{"tipo":"assin","texto":"LOCATÁRIO"},{"tipo":"assin","texto":"Nome {{locatario.nome}}"},{"tipo":"traco","texto":"_________________________________________"},{"tipo":"assin","texto":"TESTEMUNHA 1"},{"tipo":"assin","texto":"Nome _______________________"},{"tipo":"assin","texto":"CPF ________________"},{"tipo":"traco","texto":"_________________________________________"},{"tipo":"assin","texto":"TESTEMUNHA 2"},{"tipo":"assin","texto":"Nome _______________________"},{"tipo":"assin","texto":"CPF ________________"}]},"anexos":{"I":{"titulo":{"pt":"ANEXO I – RELAÇÃO DE MÓVEIS E UTENSÍLIOS E ESTADO DE CONSERVAÇÃO","es":"ANEXO I – INVENTARIO","en":"ANNEX I – INVENTORY OF FURNITURE AND FIXTURES AND STATE OF REPAIR"},"nota":{"pt":"Descrição obrigatória nos termos do artigo 48, parágrafo único, da Lei nº 8.245/1991."},"cabecalho":{"pt":["Móvel, utensílio ou equipamento","Quantidade","Estado de conservação"]},"observacoes":{"pt":["Observações e fotos da vistoria de entrada","_________________________________________"]}},"II":{"titulo":{"pt":"ANEXO II – REGRAS ESPECÍFICAS DO IMÓVEL","es":"ANEXO II – REGLAS ESPECÍFICAS DEL INMUEBLE","en":"ANNEX II – SPECIFIC RULES OF THE PROPERTY"},"cabecalho":{"pt":["Imóvel","Regras"]}}},"variantes":{"New Time":{"unidades":["1302","1303","1304"],"padroes":{"imovel.predio":"New Time","imovel.endereco":"Av. Doutor Antônio Gouveia, 23, Pajuçara, Maceió/AL, CEP 57030-170"},"quadroImovel":{"pt":[{"tipo":"linha","texto":"{{imovel.predio}}, Studio nº {{imovel.unidade}}"},{"tipo":"linha","texto":"{{imovel.endereco}}"},{"tipo":"linha","texto":"Capacidade máxima de 4 pessoas, além de 1 bebê"},{"tipo":"linha","texto":"O imóvel é entregue mobiliado e equipado, conforme o Anexo I."}],"es":[{"tipo":"linha","texto":"{{imovel.predio}}, Studio nº {{imovel.unidade}}, {{imovel.endereco}}. Capacidad máxima de 4 personas, además de 1 bebé. Se entrega amueblado y equipado, según el Anexo I."}],"en":[{"tipo":"linha","texto":"{{imovel.predio}}, Studio No. {{imovel.unidade}}, {{imovel.endereco}}. Maximum capacity of 4 people, plus 1 baby. The property is delivered furnished and equipped, as set out in Annex I."}]},"anexoI":{"pt":{"linhaImovel":"Imóvel New Time, Studio nº {{imovel.unidade}}, Av. Doutor Antônio Gouveia, 23, Pajuçara, Maceió/AL","ambientes":[{"nome":"Ambiente integrado (quarto, sala e cozinha)","itens":[["Cama de casal tamanho queen, com base box","1"],["Painel de cabeceira em madeira ripada, com iluminação","1"],["Mesa de apoio lateral da cama","1"],["Sofá-cama de dois lugares","1"],["Televisão de tela plana fixada na parede","1"],["Ar-condicionado tipo split","1"],["Cortinas","conferir"],["Arara de roupas com prateleira e cabides","1"],["Estante em nichos iluminados, com objetos decorativos","1"],["Ilha de refeição com tampo","1"],["Banquetas altas de madeira","2"],["Luminárias pendentes","3"]]},{"nome":"Cozinha","itens":[["Armários planejados com bancada, pia e torneira","1"],["Geladeira em inox","1"],["Louças, copos, talheres e utensílios de cozinha","conferir"],["Eletroportáteis","conferir"]]},{"nome":"Banheiro","itens":[["Box de vidro com chuveiro","1"],["Bancada com cuba de apoio e torneira","1"],["Espelho","1"],["Vaso sanitário com ducha higiênica","1"]]},{"nome":"Enxoval e acesso","itens":[["Jogo de cama, travesseiros e mantas","conferir"],["Toalhas de banho e de rosto","conferir"],["Cartão de acesso","conferir"]]},{"nome":"Outros itens encontrados na vistoria","itens":[],"linhasEmBranco":5}]},"es":"La lista de muebles, utensilios y estado de conservación es la del Anexo I de la versión en portugués. Comprende cama queen con base, cabecero iluminado, mesa de luz, sofá cama de dos plazas, televisor de pantalla plana, aire acondicionado split, cortinas, perchero con estante, estante con nichos, isla de comidas con 2 banquetas altas y 3 lámparas colgantes; cocina con muebles, mesada y pileta, heladera de acero inoxidable, vajilla, vasos, cubiertos, utensilios y pequeños electrodomésticos; baño con box de vidrio y ducha, mesada con bacha, espejo e inodoro con ducha higiénica; ropa de cama, almohadas, mantas, toallas y tarjeta de acceso.","en":"The list of furniture, fixtures and state of repair is the one in Annex I of the Portuguese version. It includes a queen-size bed with box base, slatted wood headboard panel with lighting, bedside table, two-seater sofa bed, wall-mounted flat-screen TV, split air conditioner, curtains, clothes rack with shelf and hangers, shelving with lit niches and decorative objects, dining island with 2 high wooden stools and 3 pendant lamps; kitchen with built-in cabinets, countertop, sink and faucet, stainless steel refrigerator, dishes, glasses, cutlery, kitchen utensils and small appliances; bathroom with glass shower enclosure, countertop with vessel sink and faucet, mirror and toilet with bidet sprayer; bed linen, pillows, blankets, bath and face towels, and access card."},"anexoII":{"pt":{"imovel":["New Time","(Studios 1302, 1303 e 1304)","Av. Dr. Antônio Gouveia, 23, Pajuçara, Maceió/AL"],"regras":["Capacidade de até 4 pessoas, além de 1 bebê.","{{imovel.pessoaExtra}}","Acesso por cartão.","Proibido fumar no interior. Permitido fumar na varanda.","Sauna, jacuzzi, spa e máquina de lavar do prédio são cobrados à parte pelo condomínio."]},"es":"New Time (Studios 1302, 1303 y 1304), Av. Dr. Antônio Gouveia, 23, Pajuçara, Maceió/AL. Capacidad de hasta 4 personas, además de 1 bebé. {{imovel.pessoaExtra}} Acceso con tarjeta. Prohibido fumar en el interior, permitido fumar en el balcón. Sauna, jacuzzi, spa y lavarropas del edificio los cobra aparte el condominio.","en":"New Time (Studios 1302, 1303 and 1304), Av. Dr. Antônio Gouveia, 23, Pajuçara, Maceió/AL. Capacity of up to 4 people, plus 1 baby. {{imovel.pessoaExtra}} Access by card. Smoking is prohibited indoors and permitted on the balcony. The building's sauna, jacuzzi, spa and washing machine are charged separately by the condominium."},"traducaoEspanholNova":false},"Loft Residence":{"unidades":["607","807"],"padroes":{"imovel.predio":"Loft Residence","imovel.endereco":"Cruz das Almas, Maceió/AL"},"quadroImovel":{"pt":[{"tipo":"linha","texto":"{{imovel.predio}}, Studio nº {{imovel.unidade}}"},{"tipo":"linha","texto":"{{imovel.endereco}}"},{"tipo":"linha","texto":"Capacidade máxima de 3 pessoas"},{"tipo":"linha","texto":"O imóvel é entregue mobiliado e equipado, conforme o Anexo I."}],"es":[{"tipo":"linha","texto":"{{imovel.predio}}, Studio nº {{imovel.unidade}}, {{imovel.endereco}}. Capacidad máxima de 3 personas. Se entrega amueblado y equipado, según el Anexo I."}],"en":[{"tipo":"linha","texto":"{{imovel.predio}}, Studio No. {{imovel.unidade}}, {{imovel.endereco}}. Maximum capacity of 3 people. The property is delivered furnished and equipped, as set out in Annex I."}]},"anexoI":{"pt":{"linhaImovel":"Imóvel Loft Residence, Studio nº {{imovel.unidade}}, Cruz das Almas, Maceió/AL","ambientes":[{"nome":"Quarto e sala","itens":[["Cama de casal com base box","1"],["Sofá-cama","1"],["Painel de madeira com televisão de tela plana","1"],["Mesa de trabalho ou escrivaninha","1"],["Cadeiras","conferir"],["Prateleiras e objetos decorativos","conferir"],["Guarda-roupa","conferir"],["Mesa de cabeceira com luminária de leitura","conferir"],["Quadro decorativo","conferir"],["Cortinas","conferir"]]},{"nome":"Cozinha","itens":[["Armários com pia e torneira","1"],["Geladeira em inox","1"],["Louças, copos, talheres e utensílios de cozinha","conferir"],["Eletroportáteis","conferir"]]},{"nome":"Banheiro","itens":[["Box de vidro com chuveiro","1"],["Gabinete com cuba e torneira","1"],["Espelho","1"],["Vaso sanitário","1"]]},{"nome":"Enxoval e acesso","itens":[["Jogo de cama, travesseiros e mantas","conferir"],["Toalhas de banho e de rosto","conferir"],["Fechadura com código numérico","1"]]},{"nome":"Outros itens encontrados na vistoria","itens":[],"linhasEmBranco":5}]},"es":"La lista de muebles, utensilios y estado de conservación es la del Anexo I de la versión en portugués. Comprende cama de dos plazas con base, sofá cama, panel de madera con televisor de pantalla plana, mesa de trabajo o escritorio, sillas, estantes y objetos decorativos, ropero, mesa de luz con lámpara de lectura, cuadro decorativo y cortinas; cocina con muebles, pileta, heladera de acero inoxidable, vajilla, vasos, cubiertos, utensilios y pequeños electrodomésticos; baño con box de vidrio y ducha, mueble con bacha, espejo e inodoro; ropa de cama, almohadas, mantas, toallas y cerradura con código numérico.","en":"The list of furniture, fixtures and state of repair is the one in Annex I of the Portuguese version. It includes a double bed with box base, sofa bed, wooden panel with flat-screen TV, work table or desk, chairs, shelves and decorative objects, wardrobe, bedside table with reading lamp, decorative picture and curtains; kitchen with cabinets, sink and faucet, stainless steel refrigerator, dishes, glasses, cutlery, kitchen utensils and small appliances; bathroom with glass shower enclosure, vanity cabinet with sink and faucet, mirror and toilet; bed linen, pillows, blankets, bath and face towels, and lock with numeric code."},"anexoII":{"pt":{"imovel":["Loft Residence","(Studios 607 e 807)","Cruz das Almas, Maceió/AL"],"regras":["Capacidade de até 3 pessoas.","{{imovel.pessoaExtra}}","Acesso por código numérico, enviado no dia da entrada.","Proibido fumar em toda a unidade.","Antes de entrar com veículo, apresentar na guarita os documentos de identificação dos ocupantes."]},"es":"Loft Residence (Studios 607 y 807), Cruz das Almas, Maceió/AL. Capacidad de hasta 3 personas. {{imovel.pessoaExtra}} Acceso por código numérico, enviado el día de la entrada. Prohibido fumar en toda la unidad. Antes de entrar con un vehículo, presentar en la garita los documentos de identificación de los ocupantes.","en":"Loft Residence (Studios 607 and 807), Cruz das Almas, Maceió/AL. Capacity of up to 3 people. {{imovel.pessoaExtra}} Access by numeric code, sent on the check-in day. Smoking is prohibited throughout the unit. Before entering with a vehicle, present the occupants' identity documents at the gatehouse."},"traducaoEspanholNova":true},"ILOA Residence":{"unidades":["Apto 202, Bloco E"],"padroes":{"imovel.predio":"ILOA Residence","imovel.unidade":"Apto 202, Bloco E","imovel.endereco":"ILOA Resort, Barra de São Miguel/AL"},"quadroImovel":{"pt":[{"tipo":"linha","texto":"{{imovel.predio}}, {{imovel.unidade}}"},{"tipo":"linha","texto":"{{imovel.endereco}}"},{"tipo":"linha","texto":"Capacidade máxima de 6 pessoas, além de 1 bebê"},{"tipo":"linha","texto":"O imóvel é entregue mobiliado e equipado, conforme o Anexo I."}],"es":[{"tipo":"linha","texto":"{{imovel.predio}}, {{imovel.unidade}}, {{imovel.endereco}}. Capacidad máxima de 6 personas, además de 1 bebé. Se entrega amueblado y equipado, según el Anexo I."}],"en":[{"tipo":"linha","texto":"{{imovel.predio}}, {{imovel.unidade}}, {{imovel.endereco}}. Maximum capacity of 6 people, plus 1 baby. The property is delivered furnished and equipped, as set out in Annex I."}]},"anexoI":{"pt":{"linhaImovel":"Imóvel ILOA Residence, {{imovel.unidade}}, ILOA Resort, Barra de São Miguel/AL","ambientes":[{"nome":"Sala de estar e jantar","itens":[["Sofá com manta","1"],["Tapete","1"],["Mesa de centro em acrílico","1"],["Cadeira de descanso em madeira","1"],["Painel com televisão de tela plana e bancada","1"],["Quadros decorativos","conferir"],["Mesa de jantar retangular","1"],["Cadeiras de acrílico","conferir"],["Luminária pendente","1"],["Cortinas","conferir"]]},{"nome":"Cozinha","itens":[["Armários com bancada, pia e torneira","1"],["Geladeira","1"],["Micro-ondas","1"],["Louças, copos, talheres e utensílios de cozinha","conferir"],["Eletroportáteis","conferir"]]},{"nome":"Suíte","itens":[["Cama de casal com base box","1"],["Mesas de cabeceira","2"],["Abajures","2"],["Quadros decorativos","2"],["Guarda-roupa de portas de correr","1"],["Cortina","conferir"]]},{"nome":"Quarto 2","itens":[["Camas de solteiro","2"],["Mesa de cabeceira","1"],["Quadros decorativos","2"],["Guarda-roupa de portas de correr","1"]]},{"nome":"Quarto 3","itens":[["Camas de solteiro","2"],["Mesa de cabeceira","1"],["Cortina","conferir"]]},{"nome":"Varanda","itens":[["Mesa","1"],["Cadeiras","conferir"]]},{"nome":"Banheiros","itens":[["Box de vidro com chuveiro","conferir"],["Bancada com cuba de apoio e torneira","conferir"],["Espelho","conferir"],["Vaso sanitário","conferir"]]},{"nome":"Enxoval e acesso","itens":[["Jogo de cama, travesseiros e mantas","conferir"],["Toalhas de banho e de rosto","conferir"],["Chaves ou cartão de acesso","conferir"]]},{"nome":"Outros itens encontrados na vistoria","itens":[],"linhasEmBranco":5}]},"es":"La lista de muebles, utensilios y estado de conservación es la del Anexo I de la versión en portugués. Comprende sala de estar y comedor con sofá con manta, alfombra, mesa de centro de acrílico, silla de descanso de madera, panel con televisor de pantalla plana y mesada, cuadros decorativos, mesa de comedor rectangular, sillas de acrílico, lámpara colgante y cortinas; cocina con muebles, mesada y pileta, heladera, microondas, vajilla, vasos, cubiertos, utensilios y pequeños electrodomésticos; suite con cama de dos plazas con base, 2 mesas de luz, 2 veladores, 2 cuadros decorativos, ropero de puertas corredizas y cortina; cuarto 2 con 2 camas de una plaza, mesa de luz, 2 cuadros decorativos y ropero de puertas corredizas; cuarto 3 con 2 camas de una plaza, mesa de luz y cortina; balcón con mesa y sillas; baños con box de vidrio y ducha, mesada con bacha, espejo e inodoro; ropa de cama, almohadas, mantas, toallas y llaves o tarjeta de acceso.","en":"The list of furniture, fixtures and state of repair is the one in Annex I of the Portuguese version. It includes a living and dining room with sofa with throw, rug, acrylic coffee table, wooden lounge chair, panel with flat-screen TV and sideboard, decorative pictures, rectangular dining table, acrylic chairs, pendant lamp and curtains; kitchen with cabinets, countertop, sink and faucet, refrigerator, microwave, dishes, glasses, cutlery, kitchen utensils and small appliances; master suite with double bed with box base, 2 bedside tables, 2 table lamps, 2 decorative pictures, sliding-door wardrobe and curtain; bedroom 2 with 2 single beds, bedside table, 2 decorative pictures and sliding-door wardrobe; bedroom 3 with 2 single beds, bedside table and curtain; balcony with table and chairs; bathrooms with glass shower enclosure, countertop with vessel sink and faucet, mirror and toilet; bed linen, pillows, blankets, bath and face towels, and keys or access card."},"anexoII":{"pt":{"imovel":["ILOA Residence","(Apto 202, Bloco E)","ILOA Resort, Barra de São Miguel/AL"],"regras":["Capacidade de até 6 pessoas, além de 1 bebê.","{{imovel.pessoaExtra}}","Reserva com antecedência mínima de 2 dias.","Pré-check-in obrigatório, com nome e CPF de todos os ocupantes, para envio à recepção do condomínio.","Acesso conforme as instruções enviadas antes da entrada.","Proibido fumar no interior. Permitido fumar na varanda.","A louça utilizada deve ser lavada antes da saída."]},"es":"ILOA Residence (Apto 202, Bloco E), ILOA Resort, Barra de São Miguel/AL. Capacidad de hasta 6 personas, además de 1 bebé. {{imovel.pessoaExtra}} Reserva con una antelación mínima de 2 días. Pre-check-in obligatorio, con nombre y CPF de todos los ocupantes, para envío a la recepción del condominio. Acceso según las instrucciones enviadas antes de la entrada. Prohibido fumar en el interior, permitido fumar en el balcón. La vajilla utilizada debe lavarse antes de la salida.","en":"ILOA Residence (Apto 202, Bloco E), ILOA Resort, Barra de São Miguel/AL. Capacity of up to 6 people, plus 1 baby. {{imovel.pessoaExtra}} Bookings must be made at least 2 days in advance. Pre-check-in is mandatory, with the name and CPF of all occupants, to be sent to the condominium reception. Access according to the instructions sent before check-in. Smoking is prohibited indoors and permitted on the balcony. Dishes used must be washed before check-out."},"traducaoEspanholNova":true}}};
  var REGRAS_SITE = {"EXTRA":{"607":{"acimaDe":2,"porNoite":30},"807":{"acimaDe":2,"porNoite":30},"1302":{"acimaDe":2,"porNoite":30},"1303":{"acimaDe":2,"porNoite":30},"1304":{"acimaDe":2,"porNoite":30},"ILOA":{"acimaDe":2,"porNoite":30}},"SITE":{"607":{"nome":"Studio 607","predio":"Loft Residence","pagina":"loft-residence"},"807":{"nome":"Studio 807","predio":"Loft Residence","pagina":"loft-residence"},"1302":{"nome":"Studio 1302","predio":"New Time","pagina":"new-time"},"1303":{"nome":"Studio 1303","predio":"New Time","pagina":"new-time"},"1304":{"nome":"Studio 1304","predio":"New Time","pagina":"new-time"},"ILOA":{"nome":"Apartamento 3 quartos","predio":"ILOA Residence","pagina":"iloa"}}};
  var C = (function () {
    var module = { exports: {} };
    var require = function (n) {
      if (/modelo-contrato/.test(n)) return MODELO;
      if (/reserva-direta-site/.test(n)) return REGRAS_SITE;
      if (n === 'node:crypto') return { createHash: function () { throw new Error('no navegador use NotteContrato.hash (assíncrono)'); } };
      throw new Error('módulo indisponível no site: ' + n);
    };
// Modelo único do contrato da reserva direta da Notte Stays (site e computador usam este mesmo texto).
// Carregar com require não lê nem grava nada: o modelo-contrato.json só é lido na primeira chamada.
//
//   const contrato = require('./contrato/contrato');
//   const html = contrato.montar({ dados, predio: 'New Time', idioma: 'pt' | 'pt+es', aceite });
//   const hash = contrato.impressaoDigital(html);

const crypto = require('node:crypto');

let _modelo = null;
function modelo() {
  if (!_modelo) _modelo = require('./modelo-contrato.json');
  return _modelo;
}

const PREDIOS = ['New Time', 'Loft Residence', 'ILOA Residence'];
const MARCADOR = /\{\{([A-Za-z0-9.]+)\}\}/g;
const DINHEIRO = new Set(['valores.diarias', 'valores.acrescimo', 'valores.total', 'desconto.valor']);
const DATAS = new Set(['periodo.entrada', 'periodo.saida', 'pagamento.prazo']);
const DERIVADOS = new Set(['locadora.nomeQualificado', 'desconto.marcaDireta', 'desconto.marcaClube',
  'desconto.percentualClube', 'desconto.descricaoEs', 'ocupantes.lista', 'imovel.pessoaExtra']);

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const vazio = v => v == null || (typeof v === 'string' && v.trim() === '') || v === false;

function pegar(obj, caminho) {
  let o = obj;
  for (const parte of caminho.split('.')) {
    if (o == null) return undefined;
    if (Array.isArray(o) && /^\d+$/.test(parte)) o = o[Number(parte) - 1];
    else o = o[parte];
  }
  return o;
}

function isoParaBr(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));
  return m ? `${m[3]}/${m[2]}/${m[1]}` : s;
}

function reais(n) {
  return Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function ocupanteTexto(o) {
  if (vazio(o)) return null;
  if (typeof o === 'object') {
    const t = [o.nome, o.documento, vazio(o.idade) ? null : `${o.idade} anos`].filter(x => !vazio(x)).join(', ');
    return t || null;
  }
  return String(o);
}

// 11/12/2026 (valor decidido por ele em 10/12, recado da concorrência): a frase do acréscimo por pessoa do Anexo II não
// fica mais escrita no modelo-contrato.json (lá dizia R$ 50 no New Time e "sem acréscimo" nos Studios depois que o site
// passou a cobrar R$ 30). Ela sai do MESMO número que o site cobra:
//   1º dados.pessoaExtra = { acimaDe, porNoite }: o que o site mostrou ao hóspede (reserva-site.js grava na pré-reserva,
//      vindo do disponibilidade.json); assim o contrato remontado depois tem a mesma impressão digital do aceite;
//   2º sem ele, o EXTRA do reserva-direta-site.js (o que gera o disponibilidade.json), pela unidade (ou pelo prédio,
//      se todas as unidades do prédio cobram igual). Mudou a taxa? Muda só lá.
function regrasDoSite() {
  try { return require('../reserva-direta-site'); } catch (e) { return null; }
}
function pessoaExtraDe(predio, dados) {
  dados = dados || {};
  const d = dados.pessoaExtra;
  if (d && typeof d === 'object' && Number.isFinite(Number(d.porNoite))) {
    return { acimaDe: Number.isFinite(Number(d.acimaDe)) ? Number(d.acimaDe) : 2, porNoite: Number(d.porNoite) };
  }
  const S = regrasDoSite();
  if (!S || !S.EXTRA || !S.SITE) return null;
  const ids = Object.keys(S.SITE).filter(id => S.SITE[id].predio === predio);
  const un = String(pegar(dados, 'imovel.unidade') || '');
  const qual = ids.find(id => new RegExp('(^|\\D)' + id + '(\\D|$)').test(un));
  const lista = (qual ? [qual] : ids).map(id => S.EXTRA[id] ? { acimaDe: S.EXTRA[id].acimaDe, porNoite: S.EXTRA[id].porNoite } : { acimaDe: 2, porNoite: 0 });
  if (!lista.length) return null;
  const um = JSON.stringify(lista[0]);
  return lista.every(x => JSON.stringify(x) === um) ? lista[0] : null;
}
const ordinalEn = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
function textoPessoaExtra(ex, lingua) {
  if (!ex) return null;
  if (!(ex.porNoite > 0)) return { pt: 'Sem acréscimo por pessoa.', es: 'Sin recargo por persona.', en: 'No per-person surcharge.' }[lingua || 'pt'];
  const v = reais(ex.porNoite), n = ex.acimaDe + 1;
  if (lingua === 'es') return `Recargo de R$ ${v} por noche por persona a partir de la ${n}ª.`;
  if (lingua === 'en') return `Surcharge of R$ ${v} per night per person from the ${ordinalEn(n)} person onwards.`;
  return `Acréscimo de R$ ${v} por noite por pessoa a partir da ${n}ª.`;
}

function variante(predio) {
  const m = modelo();
  const v = m.variantes[predio];
  if (!v) throw new Error(`Prédio desconhecido: ${predio}. Use um destes: ${Object.keys(m.variantes).join(', ')}`);
  return v;
}

// Devolve uma função id -> texto (sem escapar) ou null quando o campo está vazio.
// 26/11/2026: tradução em espanhol OU inglês (ordem dele: "faltou em ingles"); dados.es / dados.en trocam palavras na tradução
function resolvedor(predio, dados, lingua) {
  const m = modelo();
  const v = variante(predio);
  const campos = new Map(m.campos.map(c => [c.id, c]));
  const es = (lingua !== 'pt' && dados[lingua]) || {};

  function bruto(id) {
    let x;
    if (lingua !== 'pt') {
      x = Object.prototype.hasOwnProperty.call(es, id) ? es[id] : pegar(es, id);
      if (vazio(x)) x = undefined;
    }
    if (x === undefined) x = pegar(dados, id);
    if (vazio(x) && v.padroes && !vazio(v.padroes[id])) x = v.padroes[id];
    const c = campos.get(id);
    if (vazio(x) && c && !vazio(c.padrao)) x = c.padrao;
    return vazio(x) ? null : x;
  }

  function valor(id) {
    const d = dados.desconto || {};
    switch (id) {
      case 'locadora.nomeQualificado': {
        const nome = valor('locadora.nome');
        const q = valor('locadora.qualificacao');
        return nome ? (q ? `${nome}, ${q}` : nome) : null;
      }
      case 'desconto.marcaDireta': return d.direta ? 'X' : ' ';
      case 'desconto.marcaClube': return vazio(d.clubePercentual) ? ' ' : 'X';
      case 'desconto.percentualClube': return vazio(d.clubePercentual) ? '____' : String(d.clubePercentual);
      case 'desconto.descricaoEs': {
        const partes = [];
        if (lingua === 'en') {
          if (d.direta) partes.push('Direct booking discount of at least 10%');
          if (!vazio(d.clubePercentual)) partes.push(`Clube Notte discount, ${d.clubePercentual}% in total, depending on the dates`);
          return partes.length ? partes.join(' and ') : `Discount ${m.vazio}`;
        }
        if (d.direta) partes.push('Descuento de reserva directa de al menos el 10%');
        if (!vazio(d.clubePercentual)) partes.push(`descuento del Club Notte, ${d.clubePercentual}% en total, según las fechas`);
        return partes.length ? partes.join(' y ') : `Descuento ${m.vazio}`;
      }
      case 'imovel.pessoaExtra': return textoPessoaExtra(pessoaExtraDe(predio, dados), lingua);
      case 'ocupantes.lista': {
        const lista = (Array.isArray(dados.ocupantes) ? dados.ocupantes : []).map(ocupanteTexto).filter(Boolean);
        return lista.length ? lista.join(', ') : null;
      }
      case 'periodo.noites': {
        const n = bruto(id);
        if (n != null) return String(n);
        const a = pegar(dados, 'periodo.entrada'), b = pegar(dados, 'periodo.saida');
        if (/^\d{4}-\d{2}-\d{2}$/.test(a || '') && /^\d{4}-\d{2}-\d{2}$/.test(b || '')) {
          const dias = Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 864e5);
          if (dias > 0) return String(dias);
        }
        return null;
      }
    }
    if (!campos.has(id)) throw new Error(`Marcador sem campo no modelo: {{${id}}}`);
    if (/^ocupantes\.\d$/.test(id)) return ocupanteTexto(bruto(id));
    const x = bruto(id);
    if (x == null) return null;
    if (DINHEIRO.has(id) && typeof x === 'number') return reais(x);
    if (DATAS.has(id)) return isoParaBr(x);
    return String(x);
  }
  return valor;
}

function preencher(texto, valor) {
  const m = modelo();
  const campos = new Map(m.campos.map(c => [c.id, c]));
  return esc(texto).replace(MARCADOR, (_, id) => {
    if (!campos.has(id) && !DERIVADOS.has(id)) throw new Error(`Marcador desconhecido: {{${id}}}`);
    const x = valor(id);
    if (x != null) return esc(x);
    const c = campos.get(id);
    return esc((c && c.vazio) || m.vazio);
  });
}

// Estrutura do contrato numa língua, na ordem do documento, com os marcadores ainda no texto.
function blocos(predio, lingua = 'pt', { comTraducao = false } = {}) {
  const m = modelo();
  const v = variante(predio);
  const L = lingua;
  const out = [];
  const add = (tipo, texto, extra) => out.push(Object.assign({ tipo, texto }, extra || {}));
  // comTraducao: false | true (= espanhol, como antes) | 'es' | 'en'
  const trad = comTraducao === true ? 'es' : comTraducao || null;

  add('titulo', m.titulo[L]);
  add('subtitulo', m.subtitulo[L]);
  if (L !== 'pt') add('corpo', m.avisoTraducao[L]);
  add('corpo', m.preambulo[L]);
  for (const q of m.quadroResumo[L]) {
    if (q.variante) for (const x of v[q.variante][L]) out.push(Object.assign({}, x));
    else out.push(Object.assign({}, q));
  }
  for (const c of m.clausulas) {
    add('clausula', c.titulo[L]);
    for (const p of c.paragrafos) {
      if (p.somenteComTraducao && L === 'pt' && !trad) continue;
      // 15.5 em português diz qual é a língua da tradução (ptEn quando a tradução é em inglês)
      add(p.tipo, L === 'pt' && trad === 'en' && p.ptEn ? p.ptEn : p[L], { id: p.id });
    }
  }
  if (L === 'pt') {
    for (const f of m.fecho.pt) out.push(Object.assign({}, f));
    add('anexo', m.anexos.I.titulo.pt);
    add('nota', m.anexos.I.nota.pt);
    add('linha', v.anexoI.pt.linhaImovel);
    for (const a of v.anexoI.pt.ambientes) {
      const linhas = a.itens.map(([item, qtd]) => [item, qtd, '']);
      for (let i = 0; i < (a.linhasEmBranco || 0); i++) linhas.push(['', '', '']);
      out.push({ tipo: 'tabela', titulo: a.nome, cabecalho: m.anexos.I.cabecalho.pt, linhas });
    }
    for (const o of m.anexos.I.observacoes.pt) add('linha', o);
    add('anexo', m.anexos.II.titulo.pt);
    out.push({ tipo: 'regras', cabecalho: m.anexos.II.cabecalho.pt, imovel: v.anexoII.pt.imovel, regras: v.anexoII.pt.regras });
  } else {
    add('anexo', m.anexos.I.titulo[L]);
    add('corpo', v.anexoI[L]);
    add('anexo', m.anexos.II.titulo[L]);
    add('corpo', v.anexoII[L]);
  }
  return out;
}

const TAG = { titulo: 'h1', subtitulo: 'p', secao: 'h2', anexo: 'h2', item: 'h3', clausula: 'h3' };

function blocoHtml(b, valor) {
  const t = s => preencher(s, valor);
  if (b.tipo === 'tabela') {
    return `<h4>${t(b.titulo)}</h4><table class="inv"><thead><tr>${b.cabecalho.map(h => `<th>${t(h)}</th>`).join('')}</tr></thead><tbody>` +
      b.linhas.map(l => `<tr>${l.map(c => `<td>${t(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
  }
  if (b.tipo === 'regras') {
    return `<table class="regras"><thead><tr>${b.cabecalho.map(h => `<th>${t(h)}</th>`).join('')}</tr></thead><tbody><tr>` +
      `<td>${b.imovel.map(t).join('<br>')}</td><td>${b.regras.map(r => `<p>${t(r)}</p>`).join('')}</td></tr></tbody></table>`;
  }
  const tag = TAG[b.tipo] || 'p';
  return `<${tag} class="${b.tipo}">${t(b.texto)}</${tag}>`;
}

const CSS = `@page{size:A4;margin:20mm 18mm}
*{box-sizing:border-box}
body{background:#fff;color:#111;font:11pt/1.5 Georgia,'Times New Roman',serif;max-width:174mm;margin:0 auto;padding:8mm 0}
h1{font-size:13.5pt;text-align:center;letter-spacing:.03em;margin:0 0 1mm}
p.subtitulo{text-align:center;margin:0 0 6mm;color:#333}
h2{font-size:11.5pt;margin:7mm 0 2mm;text-align:center}
h3{font-size:11pt;margin:5mm 0 1.5mm}
h3.item{margin:3.5mm 0 1mm}
h4{font-size:10.5pt;margin:4mm 0 1mm}
p{margin:0 0 2mm;text-align:justify}
p.linha,p.nota{margin:0 0 .8mm;text-align:left;white-space:pre-wrap}
p.nota{font-style:italic;color:#333}
p.alinea{margin-left:8mm}
p.local{margin-top:6mm}
p.traco{margin:12mm 0 0}
p.assin{margin:0;text-align:left}
table{width:100%;border-collapse:collapse;margin:0 0 3mm;font-size:10pt;page-break-inside:avoid}
th,td{border:1px solid #777;padding:1.2mm 2mm;text-align:left;vertical-align:top}
table.inv td{height:6.5mm}
table.inv th:nth-child(2),table.inv td:nth-child(2){width:22mm}
table.inv th:nth-child(3),table.inv td:nth-child(3){width:45mm}
table.regras td p{margin:0 0 1mm;text-align:left}
section.es{page-break-before:always}
section.aceite{page-break-inside:avoid;margin-top:8mm;border:1px solid #111;padding:3mm 4mm}
section.aceite h2{margin-top:0}
section.aceite th{width:58mm}
@media print{body{padding:0} }`;

function dataHora(em) {
  const d = em instanceof Date ? em : new Date(em);
  if (em == null || em === '' || isNaN(d.getTime())) return vazio(em) ? null : String(em);
  const local = d.toLocaleString('pt-BR', { timeZone: 'America/Maceio', dateStyle: 'short', timeStyle: 'medium' });
  return `${local} (horário de Maceió) · ${d.toISOString()}`;
}

function aceiteHtml(aceite, calculada, comEs) {
  const m = modelo();
  const linha = (rot, val) => `<tr><th>${esc(rot)}</th><td>${vazio(val) ? esc(m.vazio) : esc(val)}</td></tr>`;
  const registrada = vazio(aceite.impressao) ? calculada : String(aceite.impressao);
  const confere = registrada === calculada;
  const cod = aceite.codigoConfirmado === true ? 'sim' : aceite.codigoConfirmado === false ? 'não' : aceite.codigoConfirmado;
  return '<!--aceite--><section class="aceite">' +
    `<h2>Registro do aceite eletrônico${comEs === 'en' ? ' · Record of electronic acceptance' : comEs ? ' · Registro de la aceptación electrónica' : ''}</h2>` +
    `<p>Aceite feito pelo LOCATÁRIO no site da Notte Stays, nos termos da cláusula 14.2 (versão do modelo ${esc(m.versao)}).</p>` +
    '<table><tbody>' +
    linha('Data e hora do aceite', dataHora(aceite.em)) +
    linha('Endereço IP', aceite.ip) +
    linha('E-mail que recebeu o código', aceite.email) +
    linha('Código de confirmação conferido', cod) +
    linha('Impressão digital do texto aceito (SHA-256)', registrada) +
    (confere ? '' : linha('ATENÇÃO', `a impressão digital registrada não confere com este texto (calculada: ${calculada})`)) +
    '</tbody></table></section><!--/aceite-->';
}

function montar({ dados = {}, predio, idioma = 'pt', aceite = null } = {}) {
  if (!PREDIOS.includes(predio)) variante(predio);
  if (idioma !== 'pt' && idioma !== 'pt+es' && idioma !== 'pt+en') throw new Error(`Idioma inválido: ${idioma}. Use 'pt', 'pt+es' ou 'pt+en'.`);
  const m = modelo();
  const trad = idioma === 'pt' ? null : idioma.slice(3);          // 'es' | 'en'
  const comEs = trad === 'en' ? 'en' : !!trad;                    // nome antigo: verdadeiro = há tradução
  const vPt = resolvedor(predio, dados, 'pt');
  const corpoPt = blocos(predio, 'pt', { comTraducao: trad || false }).map(b => blocoHtml(b, vPt)).join('\n');
  let corpoEs = '';
  if (trad) {
    const vT = resolvedor(predio, dados, trad);
    corpoEs = `\n<section class="es" lang="${trad}">\n` + blocos(predio, trad).map(b => blocoHtml(b, vT)).join('\n') + '\n</section>';
  }
  const unidade = vPt('imovel.unidade');
  const titulo = `Contrato de locação por temporada · ${predio}${unidade ? ' ' + unidade : ''}`;
  const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title><meta name="modelo-contrato" content="${esc(m.versao)}">
<style>${CSS}</style></head><body>
${corpoPt}${corpoEs}
</body></html>`;
  if (!aceite) return html;
  const calculada = impressaoDigital(html);
  return html.replace('\n</body></html>', '\n' + aceiteHtml(aceite, calculada, comEs) + '\n</body></html>');
}

function decodificar(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

// Texto que entra na impressão digital: sem <head>, sem tags, sem o bloco do aceite, espaços colapsados.
function textoNormalizado(html) {
  return decodificar(String(html)
    .replace(/<!--aceite-->[\s\S]*?<!--\/aceite-->/g, ' ')
    .replace(/<head[\s>][\s\S]*?<\/head>/gi, ' ')
    .replace(/<(script|style)[\s>][\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function impressaoDigital(html) {
  return crypto.createHash('sha256').update(textoNormalizado(html), 'utf8').digest('hex');
}

module.exports = { montar, impressaoDigital, textoNormalizado, blocos, PREDIOS, modelo, pessoaExtraDe, textoPessoaExtra };

    return module.exports;
  })();
  var P = (function () {
    var module = { exports: {} };
/*
 * pix-copia-cola.js — Pix "copia e cola" com o valor exato (01/11/2026, ordem dele: "Sim, ponha"). Mesma conta da tela do
 * painel (pixCopiaCola no build_v2.py): BR Code estático do Banco Central (EMV com CRC16), sem plataforma de pagamento.
 * Chave celular vira +55..., CPF/CNPJ só números; nome até 25 letras sem acento; o identificador é o código da reserva.
 * Puro: não lê nem grava nada.
 */
const campo = (id, v) => { v = String(v); return id + String(v.length).padStart(2, '0') + v; };
const texto = (s, max) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().toUpperCase().slice(0, max);
function crc16(s) {
  let c = 0xFFFF;
  for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; }
  return c.toString(16).toUpperCase().padStart(4, '0');
}
function pixCopiaCola({ chave, tipo, titular, cidade = 'MACEIO' }, valor, txid) {
  let k = String(chave || '').trim(); if (!k || !(valor > 0)) return '';
  const t = String(tipo || '').toLowerCase();
  if (/celular|telefone/.test(t)) { k = k.replace(/\D/g, ''); k = '+' + (k.length <= 11 ? '55' : '') + k; }
  else if (/cpf|cnpj/.test(t)) k = k.replace(/\D/g, '');
  const tx = texto(txid, 25).replace(/ /g, '') || '***';
  const s = campo('00', '01') + campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', k)) + campo('52', '0000') + campo('53', '986')
    + campo('54', Number(valor).toFixed(2)) + campo('58', 'BR') + campo('59', texto(titular, 25) || 'NOTTE STAYS') + campo('60', texto(cidade, 15) || 'MACEIO')
    + campo('62', campo('05', tx)) + '6304';
  return s + crc16(s);
}

module.exports = { pixCopiaCola, crc16 };

    return module.exports;
  })();
  var R = (function () {
    var module = { exports: {} };
/*
 * reserva-site.js — os DADOS do contrato da reserva direta feita no site (26/11/2026, fase 1). Puro e sem dependências:
 * roda no computador (require) e no navegador (embrulhado em assets/contrato-site.js por para-o-site.js), para o texto
 * que o hóspede aceita no site e o que o computador remonta depois saírem iguais (a impressão digital confere).
 *
 *   base(...)      o que o site sabe sozinho: hóspede, ocupantes, datas e valores (vai cifrado no pedido)
 *   completar(...) junta o que só chega do Google depois do código: locadora, Pix e prazo (venceEm)
 *   extenso(v, 'pt'|'es')  valor em reais por extenso      dataExtenso(iso, 'pt'|'es')
 */

const U_PT = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze',
  'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const D_PT = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const C_PT = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
function ate999Pt(n) {
  if (n === 100) return 'cem';
  const c = Math.floor(n / 100), r = n % 100, p = [];
  if (c) p.push(C_PT[c]);
  if (r) p.push(r < 20 ? U_PT[r] : D_PT[Math.floor(r / 10)] + (r % 10 ? ' e ' + U_PT[r % 10] : ''));
  return p.join(' e ');
}
function inteiroPt(n) {
  if (n === 0) return 'zero';
  const mil = Math.floor(n / 1000), resto = n % 1000;
  let s = mil ? (mil === 1 ? 'mil' : ate999Pt(mil) + ' mil') : '';
  if (resto) s += (mil ? (resto < 100 || resto % 100 === 0 ? ' e ' : ' ') : '') + ate999Pt(resto);
  return s;
}

const U_ES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece',
  'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés',
  'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const D_ES = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const C_ES = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function ate999Es(n) {
  if (n === 100) return 'cien';
  const c = Math.floor(n / 100), r = n % 100, p = [];
  if (c) p.push(C_ES[c]);
  if (r) p.push(r < 30 ? U_ES[r] : D_ES[Math.floor(r / 10)] + (r % 10 ? ' y ' + U_ES[r % 10] : ''));
  return p.join(' ');
}
// "uno" vira "un" antes de "mil" e de "reales" (veintiuno -> veintiún)
const apocope = s => s.replace(/veintiuno$/, 'veintiún').replace(/(^|\s)uno$/, '$1un');
function inteiroEs(n) {
  if (n === 0) return 'cero';
  const mil = Math.floor(n / 1000), resto = n % 1000;
  let s = mil ? (mil === 1 ? 'mil' : apocope(ate999Es(mil)) + ' mil') : '';
  if (resto) s += (mil ? ' ' : '') + ate999Es(resto);
  return s;
}

// 26/11/2026: inglês (ordem dele: "faltou em ingles")
const U_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
  'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const D_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function ate999En(n) {
  const c = Math.floor(n / 100), r = n % 100, p = [];
  if (c) p.push(U_EN[c] + ' hundred');
  if (r) p.push(r < 20 ? U_EN[r] : D_EN[Math.floor(r / 10)] + (r % 10 ? '-' + U_EN[r % 10] : ''));
  return p.join(' ');
}
function inteiroEn(n) {
  if (n === 0) return 'zero';
  const mil = Math.floor(n / 1000), resto = n % 1000;
  return [mil ? ate999En(mil) + ' thousand' : '', resto ? ate999En(resto) : ''].filter(Boolean).join(' ');
}

function extenso(valor, idioma) {
  const cent = Math.round(Number(valor) * 100), r = Math.floor(cent / 100), c = cent % 100;
  if (idioma === 'en') {
    const pr = r ? inteiroEn(r) + (r === 1 ? ' real' : ' reais') : '';
    const pc = c ? inteiroEn(c) + (c === 1 ? ' centavo' : ' centavos') : '';
    return (pr && pc ? pr + ' and ' + pc : (pr || pc || 'zero reais')) + ' (Brazilian currency)';
  }
  if (idioma === 'es') {
    const pr = r ? (r === 1 ? 'un real' : apocope(inteiroEs(r)) + ' reales') : '';
    const pc = c ? apocope(inteiroEs(c)) + (c === 1 ? ' centavo' : ' centavos') : '';
    return pr && pc ? pr + ' con ' + pc : (pr || pc || 'cero reales');
  }
  const pr = r ? (r === 1 ? 'um real' : inteiroPt(r) + (r >= 1000000 && r % 1000000 === 0 ? ' de reais' : ' reais')) : '';
  const pc = c ? inteiroPt(c) + (c === 1 ? ' centavo' : ' centavos') : '';
  return pr && pc ? pr + ' e ' + pc : (pr || pc || 'zero real');
}

const MES_PT = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dataExtenso(iso, idioma) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
  if (!m) return '';
  if (idioma === 'en') return MES_EN[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1];
  return (+m[3]) + ' de ' + (idioma === 'es' ? MES_ES : MES_PT)[+m[2] - 1] + ' de ' + m[1];
}

function predioDe(s) {
  s = String(s || '');
  return /iloa/i.test(s) ? 'ILOA Residence' : /loft/i.test(s) ? 'Loft Residence' : /new\s*time/i.test(s) ? 'New Time' : '';
}
function noitesEntre(ent, sai) {
  const out = [];
  for (let d = ent; d < sai;) {
    out.push(d);
    const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); d = x.toISOString().slice(0, 10);
  }
  return out;
}
const txt = (s, max) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, max || 120);

/*
 * base({ id, im, ent, sai, pessoas, bebe, clube, clubeVale, hospede, idioma }) -> { predio, idioma, dados, total }
 *   im: a entrada do imóvel no disponibilidade.json (nome, predio, noites, clube, anuncio, extra, longa)
 *   hospede: { nome, nacionalidade, estadoCivil, profissao, documento, rg, endereco, whatsapp, email, ocupantes:[{nome, documento, idade}] }
 */
function base({ id, im, ent, sai, pessoas, bebe, clubeVale, hospede = {}, idioma = 'pt' }) {
  const N = noitesEntre(ent, sai);
  // 22/12/2026: estadia longa (7 ou 28 noites ou mais) usa a tabela da faixa, montada pelo reserva-direta-site.js
  const faixa = (im.longa || []).filter(f => N.length >= f.de).pop() || null;
  const da = (t, n, senao) => t && t[n] != null ? t[n] : senao;
  let anunciado = 0, cobrado = 0;
  for (const n of N) {
    const direto = im.noites[n], normal = da(faixa && faixa.noites, n, direto);
    const cl = clubeVale ? da(faixa && faixa.clube, n, da(im.clube, n, normal)) : normal;
    anunciado += (im.anuncio && im.anuncio[n] != null) ? im.anuncio[n] : Math.round(direto / 0.9);
    cobrado += cl;
  }
  const ex = im.extra, acrescimo = ex && pessoas > ex.acimaDe ? (pessoas - ex.acimaDe) * ex.porNoite * N.length : 0;
  const total = cobrado + acrescimo;
  const minimo = Number(im.regras && im.regras.min && im.regras.min[ent]) || 0;
  const predio = predioDe(im.predio || im.nome);
  const oc = (hospede.ocupantes || []).filter(o => o && txt(o.nome)).slice(0, 5)
    .map(o => ({ nome: txt(o.nome, 80), documento: txt(o.documento, 30) || null, idade: o.idade !== '' && o.idade != null && !isNaN(+o.idade) ? +o.idade : null }));
  const dados = {
    imovel: { unidade: predio === 'ILOA Residence' ? null : txt(im.nome, 40) },
    // 11/12/2026: a taxa por pessoa que o site cobrou vai junto, e o Anexo II do contrato escreve a frase com ela
    // (sem extra no imóvel = "sem acréscimo por pessoa")
    pessoaExtra: ex ? { acimaDe: Number(ex.acimaDe), porNoite: Number(ex.porNoite) } : { acimaDe: 2, porNoite: 0 },
    locatario: { nome: txt(hospede.nome, 80), nacionalidade: txt(hospede.nacionalidade, 40), estadoCivil: txt(hospede.estadoCivil, 30),
      profissao: txt(hospede.profissao, 50), documento: txt(hospede.documento, 30), rg: txt(hospede.rg, 30) || null,
      endereco: txt(hospede.endereco, 320), whatsapp: txt(hospede.whatsapp, 30), email: txt(hospede.email, 120) },
    ocupantes: oc,
    periodo: { entrada: ent, saida: sai },
    valores: { diarias: anunciado, acrescimo, total, totalExtenso: extenso(total, 'pt') },
    desconto: { direta: true, clubePercentual: clubeVale ? (faixa ? faixa.clubeDesconto : 15) : null, valor: anunciado - cobrado },
    // 22/12/2026: item 9 não sai mais em branco (a cláusula 5.1 diz que o mínimo fica registrado ali). Sem as regras lidas do
    // Airbnb, a estadia mínima continua em branco (não inventa).
    especial: { estadiaMinima: im.regras ? (minimo > 2 ? minimo + ' noites' : 'não se aplica') : null, outras: bebe ? '1 bebê de até 2 anos, sem custo.' : 'nenhuma' },
    es: { 'valores.totalExtenso': extenso(total, 'es') },
    en: { 'valores.totalExtenso': extenso(total, 'en') }
  };
  if (im.regras) { dados.es['especial.estadiaMinima'] = minimo > 2 ? minimo + ' noches' : 'no se aplica'; dados.en['especial.estadiaMinima'] = minimo > 2 ? minimo + ' nights' : 'not applicable'; }
  if (!bebe) { dados.es['especial.outras'] = 'ninguna'; dados.en['especial.outras'] = 'none'; }
  if (bebe) { dados.es['especial.outras'] = '1 bebé de hasta 2 años, sin costo.'; dados.en['especial.outras'] = '1 baby up to 2 years old, free of charge.'; }
  return { id, predio, idioma: idioma === 'es' ? 'pt+es' : idioma === 'en' ? 'pt+en' : 'pt', dados, total, noites: N.length, pessoas, bebe: bebe ? 1 : 0 };
}

/* completar(b, cfg, venceEm) -> dados inteiros para contrato.montar. cfg = {locadora:{...}, administrador:{documento}, pix:{chave, tipo, titular}} */
function completar(b, cfg, venceEm) {
  const dia = String(venceEm || '').slice(0, 10);
  return Object.assign({}, b.dados, {
    locadora: Object.assign({}, (cfg && cfg.locadora) || {}),
    administrador: { documento: (cfg && cfg.administrador && cfg.administrador.documento) || '' },
    pagamento: { prazo: dia, chavePix: (cfg && cfg.pix && cfg.pix.chave) || '', titular: (cfg && cfg.pix && cfg.pix.titular) || '' },
    assinatura: { data: dataExtenso(dia, 'pt') },
    es: Object.assign({}, b.dados.es, { 'assinatura.data': dataExtenso(dia, 'es') }),
    en: Object.assign({}, b.dados.en, { 'assinatura.data': dataExtenso(dia, 'en') })
  });
}

module.exports = { base, completar, extenso, dataExtenso, predioDe, noitesEntre };

    return module.exports;
  })();
  window.NotteReserva = R;
  // impressão digital no navegador: SHA-256 do mesmo texto normalizado do computador
  C.hash = function (html) {
    var b = new TextEncoder().encode(C.textoNormalizado(html));
    return window.crypto.subtle.digest('SHA-256', b).then(function (h) {
      return Array.prototype.map.call(new Uint8Array(h), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  };
  window.NotteContrato = C;
  window.NottePix = P;
})();
