#importar flask
from flask import Flask, render_template

#declarar variable app
app=Flask(__name__)
#crear funcion de inicio y rutas

# pagina del login
@app.route('/LOGIN')
def Login():
    return render_template('formularios/login.html')

@app.route('/LOGIN2')
def Login2():
    return render_template('formularios/login2.html')

@app.route('/')
def index():
    return render_template('pagina/principal.html')

@app.route('/ENLACE_1')
def Enlace_1():
    return render_template('pagina/pagina_1.html')


@app.route('/APLICACION')
def Aplicacion():
    return render_template('formularios/aplicacion.html')


@app.route('/DBPERSONAJES')
def DBPersonajes():
    return render_template('pagina/DBPersonajes.html')

@app.route('/GALERIA')
def Galeria():
    return render_template('pagina/Galeria.html')

@app.route('/MHA')
def Mha():
    return render_template('pagina/mha.html')

@app.route('/NARUTO')
def Naruto():
    return render_template('pagina/naturo.html')

@app.route('/DEAD')
def Dead():
    return render_template('pagina/Dead.html')



#fin cuerpo 
if __name__ == '__main__':
    app.run(debug=True)